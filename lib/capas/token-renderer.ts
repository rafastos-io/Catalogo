// Port do lib/art/tokenRenderer.ts (MarketCenter) — subset imóvel.
// Substitui tokens {{...}} no HTML dos templates de capa (ct02-rodape-editorial).

import { request as httpsRequest } from 'https';
import { request as httpRequest } from 'http';
import type { BrandKit } from './brand-kit.js';

// ── Foto em base64 (volátil — sem arquivo em disco) ──────────────────────────

/**
 * Baixa a foto do imóvel em RAM e devolve um data URI base64.
 * O Chromium renderiza sem abrir conexões de rede → elimina falhas de networkidle.
 * Buffer é descartado pelo GC após uso — zero arquivo temporário.
 */
export async function fotoParaDataUri(url: string): Promise<string> {
  if (!url || url.startsWith('data:')) return url;
  try {
    const buf = await fetchBuffer(url, 8_000); // timeout 8s
    // Detecta tipo pela assinatura de bytes (JPEG vs PNG vs WebP)
    const mime = sniffMime(buf);
    return `data:${mime};base64,${buf.toString('base64')}`;
  } catch {
    // Falha silenciosa: retorna a URL original — Chromium tentará, mas não trava
    return url;
  }
}

function sniffMime(buf: Buffer): string {
  if (buf[0] === 0xff && buf[1] === 0xd8) return 'image/jpeg';
  if (buf[0] === 0x89 && buf[1] === 0x50) return 'image/png';
  if (buf[0] === 0x52 && buf[1] === 0x49) return 'image/webp';
  return 'image/jpeg';
}

function fetchBuffer(url: string, timeoutMs: number): Promise<Buffer> {
  return new Promise<Buffer>((resolve, reject) => {
    const lib = url.startsWith('https') ? httpsRequest : httpRequest;
    const req = lib(url, { timeout: timeoutMs }, (res) => {
      if (res.statusCode && res.statusCode >= 400) {
        res.resume();
        return reject(new Error(`HTTP ${res.statusCode}`));
      }
      const chunks: Buffer[] = [];
      res.on('data', (c: Buffer) => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks)));
      res.on('error', reject);
    });
    req.on('timeout', () => { req.destroy(); reject(new Error('timeout')); });
    req.on('error', reject);
    req.end();
  });
}

export interface ImovelDados {
  codigo: string;
  tipo_imovel: string | null;
  subtipo_imovel: string | null;
  bairro: string | null;
  cidade: string | null;
  finalidade: string | null;
  quartos: number | null;
  suites: number | null;
  banheiros: number | null;
  salas: number | null;
  vagas: number | null;
  area_util: number | null;
  valor_venda: number | null;
  valor_aluguel: number | null;
  foto_principal_url: string | null;
  fotos_urls: string | null; // JSON text
}

export interface TokenMap {
  [key: string]: string;
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function hasText(v: unknown): v is string {
  return typeof v === 'string' && v.trim().length > 0;
}

function containsCI(s: string | null, needle: string): boolean {
  return hasText(s) ? s.toLowerCase().includes(needle.toLowerCase()) : false;
}

/** Formata valor BRL: 2135000 → "R$ 2.135.000" */
function formatBRL(v: number | null): string {
  if (v == null || isNaN(v)) return '';
  return v.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

function coalesce<T>(...vals: Array<T | null | undefined>): T | null {
  for (const v of vals) if (v != null) return v;
  return null;
}

/** Área arredondada para inteiro; 0/ausente → null. */
function areaInteira(v: number | null | undefined): number | null {
  if (v == null || !Number.isFinite(Number(v))) return null;
  const n = Math.round(Number(v));
  return n > 0 ? n : null;
}

/** Quantidade para a arte: 0 ou ausente → '' (item escondido). */
function contagem(v: number | null | undefined): string {
  return v != null && Number(v) > 0 ? String(v) : '';
}

// ── Ficha adaptativa ─────────────────────────────────────────────────────────

/**
 * Linha de specs pronta, adaptada à finalidade, omitindo zeros.
 * - Residencial: "Área · N quartos · N suítes · N vagas"
 * - Comercial/Corporativa/Industrial: "Área · N salas · N banheiros · N vagas"
 * - Rural/Temporada: usa layout residencial como fallback
 */
function buildFicha(im: ImovelDados): string {
  const parts: string[] = [];
  const area = areaInteira(im.area_util);
  if (area) parts.push(`${area} m²`);

  const ehComercial = containsCI(im.finalidade, 'comercial') ||
                      containsCI(im.finalidade, 'corporativa') ||
                      containsCI(im.finalidade, 'industrial');

  if (ehComercial) {
    if (im.salas != null && im.salas > 0) parts.push(`${im.salas} ${im.salas === 1 ? 'sala' : 'salas'}`);
    if (im.banheiros != null && im.banheiros > 0) parts.push(`${im.banheiros} ${im.banheiros === 1 ? 'banheiro' : 'banheiros'}`);
    if (im.vagas != null && im.vagas > 0) parts.push(`${im.vagas} ${im.vagas === 1 ? 'vaga' : 'vagas'}`);
  } else {
    if (im.quartos != null && im.quartos > 0) parts.push(`${im.quartos} ${im.quartos === 1 ? 'quarto' : 'quartos'}`);
    if (im.suites != null && im.suites > 0) parts.push(`${im.suites} ${im.suites === 1 ? 'suíte' : 'suítes'}`);
    if (im.vagas != null && im.vagas > 0) parts.push(`${im.vagas} ${im.vagas === 1 ? 'vaga' : 'vagas'}`);
  }

  return parts.join('  ·  ');
}

// ── Token map ────────────────────────────────────────────────────────────────

export function buildTokenMap(
  im: ImovelDados,
  brand: BrandKit,
  logoDataUri: string,
  formato: string,
): TokenMap {
  const altura = formato === '1080x1920' ? '1920' : formato === '1080x1350' ? '1350' : '1080';

  // valor: venda se houver, senão aluguel
  const ehVenda = im.valor_venda != null && im.valor_venda > 0;
  const ehAluguel = im.valor_aluguel != null && im.valor_aluguel > 0;
  const valor = ehVenda ? formatBRL(im.valor_venda) : ehAluguel ? formatBRL(im.valor_aluguel) : '';
  const sufixoValor = ehAluguel && !ehVenda ? '/mês' : '';

  // foto: principal ou primeira das fotos_urls
  let fotoUrl = im.foto_principal_url ?? '';
  if (!fotoUrl && hasText(im.fotos_urls)) {
    try {
      const arr = JSON.parse(im.fotos_urls) as unknown;
      if (Array.isArray(arr) && arr.length > 0 && typeof arr[0] === 'string') {
        fotoUrl = arr[0];
      }
    } catch {
      // fotos_urls inválido
    }
  }

  // tipo: tipo_imovel ou subtipo
  const tipo = coalesce(im.tipo_imovel, im.subtipo_imovel) ?? '';

  // area_util arredondada com sufixo m² (vazio esconde o item na arte)
  const area = areaInteira(im.area_util);
  const areaUtil = area ? `${area} m²` : '';

  return {
    // Marca
    cor_primaria: brand.cor_primaria,
    cor_acento: brand.cor_acento,
    cor_fundo: brand.cor_fundo,
    logo_url: logoDataUri,
    logo_url_claro: logoDataUri,
    logo_url_escuro: logoDataUri,
    nome_marca: brand.nome_marca,
    fonte: brand.fonte,
    fonte_url: brand.fonte_url,

    // Corretor (fixo GRUPO URBAN)
    nome_corretor: brand.nome_corretor,
    creci: brand.creci,

    // Formato
    formato,
    largura: '1080',
    altura,

    // Imóvel
    codigo: im.codigo,
    tipo,
    bairro: im.bairro ?? '',
    cidade: im.cidade ?? '',
    // Zero ou ausente → vazio (a arte esconde o item); rótulo no singular quando 1.
    quartos: contagem(im.quartos),
    suites: contagem(im.suites),
    banheiros: contagem(im.banheiros),
    vagas: contagem(im.vagas),
    rotulo_quartos: im.quartos === 1 ? 'quarto' : 'quartos',
    rotulo_suites: im.suites === 1 ? 'suíte' : 'suítes',
    rotulo_vagas: im.vagas === 1 ? 'vaga' : 'vagas',
    salas: '',
    total_andares: '',
    area_util: areaUtil,
    area_total: '',
    valor_venda: formatBRL(im.valor_venda),
    valor_aluguel: formatBRL(im.valor_aluguel),
    valor,
    sufixo_valor: sufixoValor,
    negocio: ehVenda ? 'à venda' : ehAluguel ? 'para alugar' : '',
    finalidade: im.finalidade ?? '',
    subtipo: im.subtipo_imovel ?? '',
    foto_url: fotoUrl,
    ficha: buildFicha(im),
  };
}

// ── Substituição ─────────────────────────────────────────────────────────────

/** Substitui todos os {{token}} pelo valor. Token ausente → string vazia. */
export function substituteTokens(html: string, tokens: TokenMap): string {
  return html.replace(/\{\{(\w+)\}\}/g, (m, key: string) => {
    const v = tokens[key];
    return v != null ? v : '';
  });
}

/**
 * Template canônico: 1080×1080, .safe 980×980 com 50px de margem.
 * 4:5 (1080×1350) continua disponível via injeção se o formato pedir.
 */
function applyFormatoLayout(html: string, formato: string): string {
  const withFmt = html.replace(/data-fmt="[^"]*"/, `data-fmt="${formato}"`);
  if (formato !== '1080x1350') return withFmt;
  const portraitCss = `
html, body { height: 1350px; }
.foto { height: 1350px; }
.vinheta { height: 820px; }
.safe { top: 185px; left: 50px; width: 980px; height: 980px; }
`;
  return withFmt.replace('</style>', `${portraitCss}</style>`);
}

/** Aplica tokens no HTML do template e devolve HTML pronto pro screenshot. */
export function renderTemplateHtml(
  templateHtml: string,
  im: ImovelDados,
  brand: BrandKit,
  logoDataUri: string,
  formato: string,
): string {
  const tokens = buildTokenMap(im, brand, logoDataUri, formato);
  return applyFormatoLayout(substituteTokens(templateHtml, tokens), formato);
}
