/**
 * Sync de imóveis pela Kenlo Open API v2 — substitui o XML do Gaia.
 *
 * SÓ LEITURA na Kenlo: este módulo faz apenas GET. Nunca POST/PUT/PATCH/DELETE.
 *
 * Duas leituras incrementais a partir da marca d'água (tabela `sync_estado`):
 *  1. `GET /v2/listings?sort=updatedAt&order=desc` (cursor) até passar da marca:
 *     anúncios novos/alterados → upsert como Ativo.
 *  2. `GET /v2/properties?updatedAfter=AAAA-MM-DD` (CRM): imóvel que não está
 *     Ativo + publicado no site → Inativo (e vendido_alugado se Vendido/Locado).
 *     É assim que saídas são detectadas sem varrer a carteira inteira.
 *
 * Limite do plano de teste: 60 chamadas/hora. Uma rodada normal gasta ~10.
 * Se o teto de chamadas por rodada estoura, aplica o que leu e NÃO avança a
 * marca — a próxima rodada relê a mesma janela.
 */
import { createClient, type Client, type InValue } from '@libsql/client';
import type { SyncResult } from './xml-imoveis.js';

// ── Config ──────────────────────────────────────────────────────────────────

type KenloEnv = { base: string; key: string; userInfo: string; agencyId: string };

function kenloEnv(): KenloEnv {
  const base = (process.env.KENLO_API_BASE || 'https://imob-api.kenlo-open.com').replace(/\/+$/, '');
  const key = process.env.KENLO_API_KEY?.trim() ?? '';
  const userInfo = process.env.KENLO_USER_INFO?.trim() ?? '';
  const agencyId = process.env.KENLO_AGENCY_ID?.trim() || '61766';
  if (!key) throw new Error('KENLO_API_KEY não configurada');
  if (!userInfo) throw new Error('KENLO_USER_INFO não configurado');
  return { base, key, userInfo, agencyId };
}

/** Teto de chamadas por rodada (o plano de teste dá 60/hora). */
function maxChamadas(): number {
  const n = Number(process.env.KENLO_MAX_CHAMADAS);
  return Number.isFinite(n) && n > 0 ? n : 40;
}

const MARGEM_MS = 2 * 3600_000; // relê 2h antes da marca (atraso de índice)
const JANELA_INICIAL_MS = 2 * 86400_000; // sem marca gravada: últimos 2 dias

// ── HTTP (só GET) ───────────────────────────────────────────────────────────

class OrcamentoEsgotado extends Error {}

class KenloClient {
  chamadas = 0;
  restantes: number | null = null;
  constructor(private env: KenloEnv, private teto: number) {}

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  async get(path: string): Promise<any> {
    if (this.chamadas >= this.teto) throw new OrcamentoEsgotado(`teto de ${this.teto} chamadas por rodada`);
    if (this.restantes !== null && this.restantes <= 2) throw new OrcamentoEsgotado('limite por hora da Kenlo quase no fim');
    for (let tentativa = 1; ; tentativa++) {
      this.chamadas++;
      const res = await fetch(`${this.env.base}${path}`, {
        method: 'GET',
        headers: { 'X-API-Key': this.env.key, 'x-user-info': this.env.userInfo, Accept: 'application/json' },
        signal: AbortSignal.timeout(70_000),
      });
      const rem = Number(res.headers.get('x-ratelimit-remaining'));
      if (Number.isFinite(rem)) this.restantes = rem;
      if (res.ok) return res.json();
      if (res.status === 401 || res.status === 403) {
        throw new Error(`Kenlo recusou a chave (HTTP ${res.status}) — período de teste vencido ou permissão retirada?`);
      }
      if (res.status === 429) throw new OrcamentoEsgotado('Kenlo respondeu 429 (limite por hora)');
      if (res.status >= 500 && tentativa < 2 && this.chamadas < this.teto) {
        await new Promise((r) => setTimeout(r, 3000));
        continue;
      }
      const body = (await res.text()).slice(0, 200);
      throw new Error(`Kenlo GET ${path.split('?')[0]} → HTTP ${res.status}: ${body}`);
    }
  }
}

// ── Mapeamento anúncio → linha de `imoveis` ─────────────────────────────────

/** (usageType/propertyType) → [tipo, subtipo, finalidade], no vocabulário do XML antigo. */
const TIPOS: Record<string, [string, string, string]> = {
  'RESIDENTIAL/APARTMENT': ['Apartamento', 'Apartamento Residencial', 'Residencial'],
  'RESIDENTIAL/HOUSE': ['Casa', 'Casa Residencial', 'Residencial'],
  'RESIDENTIAL/TWO_STORY_HOUSE': ['Sobrado', 'Sobrado Residencial', 'Residencial'],
  'RESIDENTIAL/PENTHOUSE_APARTMENT': ['Cobertura', 'Cobertura Residencial', 'Residencial'],
  'RESIDENTIAL/DUPLEX_APARTMENT': ['Apartamento Duplex', 'Apartamento Duplex Residencial', 'Residencial'],
  'RESIDENTIAL/TRIPLEX_APARTMENT': ['Apartamento Triplex', 'Apartamento Triplex Residencial', 'Residencial'],
  'RESIDENTIAL/GARDEN_APARTMENT': ['Apartamento', 'Apartamento Garden', 'Residencial'],
  'RESIDENTIAL/STUDIO': ['Studio', 'Kitchenette/Studio', 'Residencial'],
  'RESIDENTIAL/LOFT': ['Loft', 'Loft Residencial', 'Residencial'],
  'RESIDENTIAL/LAND': ['Terreno', 'Terreno Padrão', 'Residencial'],
  'RESIDENTIAL/VILLAGE': ['Village', 'Village Residencial', 'Residencial'],
  'RESIDENTIAL/PENTHOUSE': ['Penthouse', 'Penthouse Residencial', 'Residencial'],
  'RESIDENTIAL/SMALL_FARM': ['Chácara', 'Chácara Rural', 'Residencial'],
  'COMMERCIAL/BUILDING': ['Prédio', 'Prédio Comercial', 'Comercial'],
  'COMMERCIAL/HOUSE': ['Casa', 'Casa Residencial', 'Comercial'],
  'COMMERCIAL/TWO_STORY_HOUSE': ['Sobrado', 'Sobrado Residencial', 'Comercial'],
  'COMMERCIAL/ROOM': ['Sala', 'Sala Comercial', 'Comercial'],
  'COMMERCIAL/POINT': ['Ponto', 'Ponto Comercial', 'Comercial'],
  'COMMERCIAL/OFFICE_FLOOR': ['Conjunto', 'Conjunto Residencial', 'Comercial'],
  'COMMERCIAL/CORPORATE_FLOOR': ['Andar Corporativo', 'Prédio Comercial', 'Comercial'],
  'COMMERCIAL/LAND': ['Terreno', 'Terreno Padrão', 'Comercial'],
  'COMMERCIAL/OUTHOUSE': ['Galpão', 'Galpão Comercial', 'Comercial'],
  'COMMERCIAL/HALL': ['Salão', 'Salão Comercial', 'Comercial'],
  'COMMERCIAL/STORY': ['Laje', 'Laje Comercial', 'Comercial'],
  'COMMERCIAL/BUSINESS': ['Loja', 'Loja Comercial', 'Comercial'],
  'CORPORATE/BUILDING': ['Prédio', 'Prédio Comercial', 'Corporativa'],
};

/** Coluna booleana → features da API (concordância ≥ 90% com o XML, medida em 21/12). */
const FEAT: Record<string, string[]> = {
  ar_condicionado: ['AIR_CONDITIONING'], varanda_gourmet: ['GOURMET_BALCONY'], varanda: ['BALCONY', 'VERANDA'],
  piscina: ['SWIMMING_POOL', 'ADULT_SWIMMING_POOL', 'HEATED_SWIMMING_POOL', 'WARM_SWIMMING_POOL'],
  sauna: ['SAUNA', 'SAUNA_DRY'], quadra_poliesportiva: ['SPORTS_COURT'], wc_empregada: ['MAID_BATHROOM'],
  escritorio: ['OFFICE'], armario_corredor: ['CABINET_HALLWAY'], armario_sala: ['CABINET_LIVING_ROOM'],
  armario_cozinha: ['CABINET_KITCHEN'], armario_area_servico: ['CABINET_LAUNDRY_ROOM'], carpete_acrilico: ['FLOOR_ACRYLIC_CARPET'],
  churrasqueira: ['BARBECUE_GRILL'], hidromassagem: ['HYDROMASSAGE_BATHTUB', 'HOT_TUB'], quintal: ['BACKYARD'],
  area_servico: ['LAUNDRY_ROOM', 'LAUNDRY_ROOM_BR'], copa: ['BREAKFAST_NOOK'], lavabo: ['HALFBATH'],
  portao_eletronico: ['ELECTRIC_GATE'], armario_closet: ['CABINET_CLOSET'], interfone: ['INTERPHONE'],
  servico_cozinha: ['KITCHEN'], armario_dormitorio: ['CABINET_BEDROOM'], armario_banheiro: ['CABINET_BATHROOM'],
  aceita_financiamento: ['ACCEPT_FINANCING'], aceita_pet: ['PET_FRIENDLY'], condominio_fechado: ['GATED_COMMUNITY'],
};

/** Mesma ordem/rótulos do BOOL_LABELS do XML. `_x` = só existe no texto de benefícios. */
const BENEF: Array<[string, string]> = [
  ['churrasqueira', 'Churrasqueira'], ['hidromassagem', 'Hidromassagem'], ['quintal', 'Quintal'], ['area_servico', 'Área de Serviço'],
  ['copa', 'Copa'], ['lavabo', 'Lavabo'], ['deposito', 'Depósito'], ['portao_eletronico', 'Portão Eletrônico'],
  ['armario_closet', 'Armário/Closet'], ['interfone', 'Interfone'], ['_agua', 'Água'], ['_esgoto', 'Esgoto'], ['_energia', 'Energia Elétrica'],
  ['servico_cozinha', 'Serviço Cozinha'], ['armario_dormitorio', 'Armário Dormitório'], ['armario_banheiro', 'Armário Banheiro'],
  ['ar_condicionado', 'Ar Condicionado'], ['aceita_pet', 'Aceita Pet'], ['varanda_gourmet', 'Varanda Gourmet'], ['varanda', 'Varanda'],
  ['piscina', 'Piscina'], ['sauna', 'Sauna'], ['quadra_poliesportiva', 'Quadra Poliesportiva'], ['wc_empregada', 'WC Empregada'],
  ['escritorio', 'Escritório'], ['armario_corredor', 'Armário Corredor'], ['armario_sala', 'Armário Sala'], ['armario_cozinha', 'Armário Cozinha'],
  ['armario_area_servico', 'Armário Área Serviço'], ['carpete_acrilico', 'Carpete/Acrílico'], ['aceita_financiamento', 'Aceita Financiamento'],
  ['aceita_negociacao', 'Aceita Negociação'],
];
const EXTRA_FEAT: Record<string, string> = { _agua: 'WATER', _esgoto: 'SEWER', _energia: 'ELECTRIC_ENERGY' };
const EXTRA_LABEL: Record<string, string> = { _agua: 'Água', _esgoto: 'Esgoto', _energia: 'Energia Elétrica' };

const vazio = (x: unknown) => x == null || x === '' || x === 0 || x === '0';
const semZero = (x: unknown): number | null => (vazio(x) ? null : Number(x));
function numOuNull(x: unknown): number | null {
  if (x == null || x === '') return null;
  const n = Number(x);
  return Number.isNaN(n) ? null : n;
}
function equivalente(a: unknown, b: unknown): boolean {
  if (vazio(a) && vazio(b)) return true;
  const na = Number(a), nb = Number(b);
  if (a != null && b != null && a !== '' && b !== '' && !Number.isNaN(na) && !Number.isNaN(nb)) {
    return Math.abs(na - nb) < 1e-6 * Math.max(1, Math.abs(na));
  }
  const norm = (s: unknown) => String(s ?? '').replace(/\r\n/g, '\n').trim();
  return norm(a) === norm(b);
}
/** ISO UTC → AAAA-MM-DD no horário de Brasília. */
function dataBRT(iso: unknown): string | null {
  const t = Date.parse(String(iso ?? ''));
  return Number.isNaN(t) ? null : new Date(t - 3 * 3600_000).toISOString().slice(0, 10);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Listing = Record<string, any>;

function mapearListing(l: Listing) {
  const d = l.details ?? {};
  const p = d.pricing ?? {};
  const a = l.address ?? {};
  const loc = d.location ?? {};
  const feats = new Set<string>(d.features ?? []);
  const imgs: Array<{ url?: string; isPrimary?: boolean }> = l.media?.image ?? [];
  const fotos = imgs.map((i) => i.url).filter((u): u is string => !!u);
  const principal = imgs.find((i) => i.isPrimary)?.url ?? fotos[0] ?? null;
  const venda = semZero(p.salePrice?.value);
  const areaUtil = semZero(d.area?.valueUsable);
  const row: Record<string, InValue> = {
    titulo: l.title || null,
    descricao: d.description ? String(d.description).replace(/\r\n/g, '\n') : null,
    valor_venda: venda,
    valor_aluguel: semZero(p.rentPrice?.value),
    preco_medio_m2: venda && areaUtil ? Math.round((venda / areaUtil) * 100) / 100 : null,
    condominio_mes: semZero(p.condoPrice?.value),
    iptu_ano: semZero(p.iptuList?.[0]?.installmentAmount?.value),
    area_util: areaUtil,
    area_total: semZero(d.area?.valueTotal),
    quartos: numOuNull(d.bedrooms),
    suites: numOuNull(d.suites),
    banheiros: numOuNull(d.bathrooms),
    vagas: numOuNull(d.garage?.value),
    vagas_cobertas: numOuNull(d.garage?.covered),
    estado: a.stateOrProvince || loc.state?.abbreviation || null,
    cidade: a.city || loc.city || null,
    bairro: a.neighborhood || loc.neighborhood || null,
    endereco: String(a.streetName ?? '').split(', nº')[0] || null,
    numero_endereco: a.streetNumber || null,
    complemento: a.unitNumber || loc.fullLocation?.complement || null,
    cep: a.postalCode || null,
    latitude: numOuNull(a.latitude),
    longitude: numOuNull(a.longitude),
    foto_principal_url: principal,
    fotos_urls: fotos.length ? JSON.stringify(fotos) : null,
    ultima_atualizacao: dataBRT(d.updateAt),
  };
  for (const [col, fs] of Object.entries(FEAT)) row[col] = fs.some((f) => feats.has(f)) ? 1 : 0;
  const tipo = TIPOS[`${d.usageType}/${d.propertyType}`] ?? null;
  return { row, feats, tipo };
}

/** Texto de benefícios a partir das colunas (mantém Água/Esgoto/Energia que o banco já tinha). */
function beneficios(cols: Record<string, unknown>, feats: Set<string>, atual = ''): string | null {
  const tem = (col: string) =>
    col.startsWith('_') ? feats.has(EXTRA_FEAT[col]) || atual.includes(EXTRA_LABEL[col]) : Number(cols[col]) === 1;
  return BENEF.filter(([col]) => tem(col)).map(([, label]) => label).join(', ') || null;
}

const COMISSAO_CAPTADOR = 1;

/** Campos do índice do CRM (`/v2/properties`) que o anúncio não traz (inclui a filial real em `officeName`). Conferido em 22/12: 252/252 iguais ao XML. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function camposCrm(h: Record<string, any>): Record<string, InValue> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const brokers: Array<Record<string, any>> = Array.isArray(h.brokers) ? h.brokers : [];
  const captador = brokers.find((b) => Number(b.brokerComissionTypeId) === COMISSAO_CAPTADOR) ?? brokers[0];
  const campos: Record<string, InValue> = {};
  if (captador?.brokerName) campos.corretor_nome = String(captador.brokerName);
  if (h.officeName) campos.filial = String(h.officeName).trim(); // filial real (o XML mandava tudo como Áquila)
  if (h.occupancy) campos.ocupacao = String(h.occupancy);
  if (h.faceName) campos.face_imovel = String(h.faceName);
  if (typeof h.exclusivity === 'boolean') campos.exclusividade = h.exclusivity ? 'Sim' : 'Não';
  return campos;
}

// ── Marca d'água ────────────────────────────────────────────────────────────

const CHAVE_MARCA = 'kenlo_listings_ate';

async function lerMarca(db: Client): Promise<string | null> {
  await db.execute(
    'CREATE TABLE IF NOT EXISTS sync_estado (chave TEXT PRIMARY KEY, valor TEXT, atualizado_em TEXT)',
  );
  const rs = await db.execute({ sql: 'SELECT valor FROM sync_estado WHERE chave = ?', args: [CHAVE_MARCA] });
  return (rs.rows[0]?.valor as string | undefined) ?? null;
}

async function gravarMarca(db: Client, valor: string): Promise<void> {
  await db.execute({
    sql: 'INSERT INTO sync_estado (chave, valor, atualizado_em) VALUES (?, ?, ?) ON CONFLICT(chave) DO UPDATE SET valor = excluded.valor, atualizado_em = excluded.atualizado_em',
    args: [CHAVE_MARCA, valor, new Date().toISOString()],
  });
}

// ── Sync ────────────────────────────────────────────────────────────────────

const STATUS_ATIVO = 1;
const STATUS_VENDIDO_LOCADO = new Set([3, 8]);

export async function syncImoveisFromKenlo(): Promise<SyncResult & { chamadas: number; completo: boolean }> {
  const start = Date.now();
  const url = process.env.TURSO_DATABASE_URL;
  const authToken = process.env.TURSO_AUTH_TOKEN;
  if (!url) throw new Error('TURSO_DATABASE_URL não configurada');
  if (!authToken) throw new Error('TURSO_AUTH_TOKEN não configurado');
  const env = kenloEnv();
  const db = createClient({ url, authToken });
  const api = new KenloClient(env, maxChamadas());

  try {
    const marca = await lerMarca(db);
    const desdeMs = (marca ? Date.parse(marca) : Date.now() - JANELA_INICIAL_MS) - MARGEM_MS;
    // properties: só data → 1 dia de folga. KENLO_CRM_DESDE força uma data (backfill manual).
    const desdeData = process.env.KENLO_CRM_DESDE?.trim() || dataBRT(new Date(desdeMs - 86400_000).toISOString())!;
    console.info(`[kenlo-sync] Marca: ${marca ?? '(nenhuma)'} → lendo desde ${new Date(desdeMs).toISOString()}`);

    let completo = true;

    // 1) Anúncios alterados (mais recentes primeiro, até passar da marca)
    const listings: Listing[] = [];
    let maisNovo = marca ?? '';
    try {
      let cursor = '';
      for (;;) {
        const q = `agencyId=${encodeURIComponent(env.agencyId)}&pageSize=100&sort=updatedAt&order=desc${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''}`;
        const body = await api.get(`/v2/listings?${q}`);
        let passou = false;
        for (const l of (body.data ?? []) as Listing[]) {
          const upd = String(l.details?.updateAt ?? '');
          if (Date.parse(upd) < desdeMs) { passou = true; break; }
          listings.push(l);
          if (upd > maisNovo) maisNovo = upd;
        }
        cursor = body.pagination?.nextCursor ?? '';
        if (passou || !cursor) break;
      }
    } catch (err) {
      if (!(err instanceof OrcamentoEsgotado)) throw err;
      completo = false;
      console.warn(`[kenlo-sync] Anúncios: parei antes da marca (${err.message})`);
    }

    // 2) Imóveis do CRM alterados → quem saiu do ar
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const fora = new Map<string, { status: number; vendido: boolean }>();
    // Campos que só o CRM tem (o anúncio não traz): corretor captador, ocupação, face, exclusividade.
    const crm = new Map<string, Record<string, InValue>>();
    try {
      for (let page = 1, total = 1; page <= total; page++) {
        const body = await api.get(`/v2/properties?updatedAfter=${desdeData}&pageSize=100&page=${page}`);
        total = Number(body.pagination?.totalPages ?? 1);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        for (const h of (body.data?.[0]?.hits ?? []) as Array<Record<string, any>>) {
          const code = String(h.propertyReference ?? '').trim().toUpperCase();
          if (!code) continue;
          const statusId = Number(h.statusId);
          if (statusId !== STATUS_ATIVO || h.publishedOnSite !== true) {
            fora.set(code, { status: statusId, vendido: STATUS_VENDIDO_LOCADO.has(statusId) });
          } else {
            crm.set(code, camposCrm(h));
          }
        }
      }
    } catch (err) {
      if (!(err instanceof OrcamentoEsgotado)) throw err;
      completo = false;
      console.warn(`[kenlo-sync] CRM: parei antes do fim (${err.message})`);
    }

    // 3) Monta as escritas
    const codes = listings.map((l) => String(l.propertyCode ?? '').trim().toUpperCase()).filter(Boolean);
    const todos = [...new Set([...codes, ...fora.keys(), ...crm.keys()])];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const atuais = new Map<string, Record<string, any>>();
    for (let i = 0; i < todos.length; i += 200) {
      const ch = todos.slice(i, i + 200);
      const rs = await db.execute({ sql: `SELECT * FROM imoveis WHERE codigo IN (${ch.map(() => '?').join(',')})`, args: ch });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      for (const r of rs.rows) atuais.set(String(r.codigo).toUpperCase(), r as Record<string, any>);
    }

    const nowIso = new Date().toISOString();
    const stmts: Array<{ sql: string; args: InValue[] }> = [];
    let novos = 0, alterados = 0, semMudanca = 0, ignorados = 0;
    const vistos = new Set<string>();

    for (const l of listings) {
      const code = String(l.propertyCode ?? '').trim().toUpperCase();
      if (!code || vistos.has(code)) continue;
      vistos.add(code);
      if (fora.has(code) || (l.purposes ?? []).includes('FOR_NONE')) { ignorados++; continue; }
      const m = mapearListing(l);
      Object.assign(m.row, crm.get(code) ?? {});
      const atual = atuais.get(code);
      if (atual) {
        const upd: Record<string, InValue> = {};
        for (const [k, val] of Object.entries({ ...m.row, status_anuncio: 'Ativo', vendido_alugado: 0 })) {
          if (k !== 'ultima_atualizacao' && !equivalente(atual[k], val)) upd[k] = val;
        }
        const benef = beneficios({ ...atual, ...upd }, m.feats, String(atual.beneficios ?? ''));
        if (!equivalente(atual.beneficios, benef)) upd.beneficios = benef;
        if (Object.keys(upd).length === 0) { semMudanca++; continue; }
        upd.ultima_atualizacao = m.row.ultima_atualizacao;
        upd.updated_at = nowIso;
        const cols = Object.keys(upd);
        stmts.push({ sql: `UPDATE imoveis SET ${cols.map((c) => `${c} = ?`).join(', ')} WHERE codigo = ?`, args: [...cols.map((c) => upd[c]), code] });
        alterados++;
      } else {
        const [tipo, subtipo, finalidade] = m.tipo ?? [null, null, null];
        if (!m.tipo) console.warn(`[kenlo-sync] ${code}: tipo sem mapeamento (${l.details?.usageType}/${l.details?.propertyType})`);
        const row: Record<string, InValue> = {
          codigo: code, filial: null, tipo_imovel: tipo, subtipo_imovel: subtipo, finalidade,
          categoria_imovel: 'Padrão', url_portal: `http://www.urbangrupo.com.br/imovel-detalhes.aspx?ref=${code}`,
          pais: 'Brasil', bairro_oficial: m.row.bairro, status_anuncio: 'Ativo', vendido_alugado: 0, tipo_oferta: '1',
          exclusividade: 'Não', criacao: dataBRT(l.details?.createAt), data_atualizacao_imovel: m.row.ultima_atualizacao,
          aceita_negociacao: 0, precisa_reforma: 0, deposito: 0, updated_at: nowIso,
          ...m.row,
        };
        row.beneficios = beneficios(row, m.feats);
        const cols = Object.keys(row);
        stmts.push({
          sql: `INSERT INTO imoveis (${cols.join(', ')}) VALUES (${cols.map(() => '?').join(', ')}) ON CONFLICT(codigo) DO NOTHING`,
          args: cols.map((c) => row[c]),
        });
        novos++;
      }
    }

    // Imóveis ativos que mudaram só no CRM (sem mexer no anúncio): atualiza os campos do CRM.
    for (const [code, campos] of crm) {
      if (vistos.has(code)) continue;
      const atual = atuais.get(code);
      if (!atual || String(atual.status_anuncio ?? '') !== 'Ativo') continue;
      const upd: Record<string, InValue> = {};
      for (const [k, val] of Object.entries(campos)) if (!equivalente(atual[k], val)) upd[k] = val;
      if (Object.keys(upd).length === 0) continue;
      upd.updated_at = nowIso;
      const cols = Object.keys(upd);
      stmts.push({ sql: `UPDATE imoveis SET ${cols.map((c) => `${c} = ?`).join(', ')} WHERE codigo = ?`, args: [...cols.map((c) => upd[c]), code] });
      alterados++;
    }

    let desativados = 0;
    for (const [code, info] of fora) {
      const atual = atuais.get(code);
      if (!atual || String(atual.status_anuncio ?? '').toLowerCase() === 'inativo') continue;
      stmts.push({
        sql: `UPDATE imoveis SET status_anuncio = 'Inativo', vendido_alugado = ?, updated_at = ? WHERE codigo = ?`,
        args: [info.vendido ? 1 : Number(atual.vendido_alugado ?? 0), nowIso, code],
      });
      desativados++;
    }

    let errors = 0;
    for (let i = 0; i < stmts.length; i += 50) {
      const chunk = stmts.slice(i, i + 50);
      try {
        await db.batch(chunk, 'write');
      } catch (err) {
        for (const s of chunk) {
          try { await db.execute(s); } catch (e) {
            errors++;
            console.error(`[kenlo-sync] Erro gravando ${String(s.args[s.args.length - 1])}:`, e instanceof Error ? e.message : e);
          }
        }
      }
    }

    if (completo && errors === 0 && maisNovo) await gravarMarca(db, maisNovo);

    const duration_ms = Date.now() - start;
    console.info(
      `[kenlo-sync] ${listings.length} anúncios lidos · ${novos} novos · ${alterados} alterados · ${semMudanca} iguais · ` +
      `${ignorados} ignorados · ${desativados} desativados · ${errors} erros · ${api.chamadas} chamadas ` +
      `(restam ${api.restantes ?? '?'} na hora) · ${completo ? 'completo' : 'PARCIAL'} · ${duration_ms}ms`,
    );
    return {
      synced: novos + alterados, errors, skipped: ignorados, deactivated: desativados,
      duration_ms, chamadas: api.chamadas, completo,
    };
  } finally {
    db.close();
  }
}
