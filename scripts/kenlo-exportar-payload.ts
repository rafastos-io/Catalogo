/**
 * Teste SOMENTE LEITURA da Kenlo Open API v2: exporta o payload de um anúncio
 * e confere se já vem com preço e com fotos sem marca d'água.
 *
 * Uso:  npx tsx scripts/kenlo-exportar-payload.ts [CODIGO]      (padrão: SO3031)
 *
 * Lê KENLO_API_BASE, KENLO_API_KEY, KENLO_USER_INFO e (opcional) KENLO_AGENCY_ID do .env.
 * Grava em out/kenlo/ (pasta ignorada pelo git):
 *   - listing-<CODIGO>.json   payload cru da API
 *   - <CODIGO>-capa.<ext>     foto de capa, para conferir a marca d'água no olho
 * Nunca imprime a chave nem o x-user-info.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';
import { randomUUID } from 'crypto';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const envPath = resolve(raiz, '.env');
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const i = t.indexOf('=');
    if (i < 0) continue;
    const k = t.slice(0, i).trim();
    const v = t.slice(i + 1).trim().replace(/^["']|["']$/g, '');
    if (v) process.env[k] ||= v;
  }
}

const BASE = (process.env.KENLO_API_BASE || 'https://imob-api.kenlo-open.com').replace(/\/+$/, '');
const KEY = process.env.KENLO_API_KEY ?? '';
const USER_INFO = process.env.KENLO_USER_INFO ?? '';
const CODIGO = (process.argv[2] || 'SO3031').trim();
const OUT = resolve(raiz, 'out', 'kenlo');

if (!KEY || !USER_INFO) {
  console.error('Preencha KENLO_API_KEY e KENLO_USER_INFO no .env (sem aspas) e rode de novo.');
  process.exit(1);
}

function agencyDoUserInfo(): string | null {
  try {
    const j = JSON.parse(Buffer.from(USER_INFO, 'base64').toString('utf8'));
    const id = j.agencyId ?? j.agency_id ?? j.id_imob;
    console.log(`x-user-info decodificado: campos [${Object.keys(j).join(', ')}]`);
    return id != null ? String(id) : null;
  } catch {
    console.warn('Não consegui decodificar o x-user-info como Base64 de JSON.');
    return null;
  }
}

const AGENCY = process.env.KENLO_AGENCY_ID || agencyDoUserInfo();

type Resp = { status: number; body: any; headers: Headers };
async function get(path: string): Promise<Resp> {
  const res = await fetch(BASE + path, {
    headers: {
      'X-API-Key': KEY,
      'x-user-info': USER_INFO,
      'x-tracking-id': randomUUID(),
      Accept: 'application/json',
    },
  });
  const txt = await res.text();
  let body: any = txt;
  try { body = JSON.parse(txt); } catch { /* corpo não-JSON (ex.: 504 do gateway) */ }
  return { status: res.status, body, headers: res.headers };
}

function erro(r: Resp): string {
  const b = r.body;
  if (b && typeof b === 'object') return `${b.code ?? ''} ${b.message ?? ''} correlationId=${b.correlationId ?? '-'}`.trim();
  return String(b).slice(0, 200);
}

const brl = (v: unknown) =>
  typeof v === 'number' ? v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : JSON.stringify(v);

async function main() {
  mkdirSync(OUT, { recursive: true });
  console.log(`Base: ${BASE} · agência: ${AGENCY ?? '(desconhecida)'} · imóvel: ${CODIGO}\n`);

  // 1. Chave válida?
  const h = await get('/v2/health');
  console.log(`1) GET /v2/health → ${h.status} ${h.status === 200 ? JSON.stringify(h.body) : erro(h)}`);
  if (h.status === 401) { console.error('   Chave ou x-user-info recusados. Pare aqui.'); process.exit(2); }
  if (!AGENCY) { console.error('   Sem agencyId: preencha KENLO_AGENCY_ID no .env.'); process.exit(2); }

  // 2. Anúncio por agência + código
  let r = await get(`/v2/listings/${encodeURIComponent(AGENCY)}/${encodeURIComponent(CODIGO)}`);
  console.log(`2) GET /v2/listings/{agencyId}/${CODIGO} → ${r.status}${r.status === 200 ? '' : ' ' + erro(r)}`);
  let listing = r.status === 200 ? r.body?.properties?.[0] : null;
  let provider = r.status === 200 ? r.body?.provider : null;

  // 2b. Se não achou pelo código, pega o primeiro anúncio da agência (para ao menos ver o formato)
  if (!listing) {
    r = await get(`/v2/listings?agencyId=${encodeURIComponent(AGENCY)}&pageSize=1`);
    console.log(`   GET /v2/listings?agencyId=…&pageSize=1 → ${r.status}${r.status === 200 ? ` (total ${r.body?.pagination?.total ?? '?'})` : ' ' + erro(r)}`);
    listing = r.status === 200 ? r.body?.data?.[0] : null;
  }
  const arquivo = resolve(OUT, `listing-${listing?.propertyCode ?? CODIGO}.json`);
  writeFileSync(arquivo, JSON.stringify(r.body, null, 2), 'utf8');
  console.log(`   payload salvo em ${arquivo}`);
  if (!listing) { console.error('\nNenhum anúncio retornado. Veja o JSON salvo.'); process.exit(3); }

  // 3. Preço
  const d = listing.details ?? {};
  const p = d.pricing;
  console.log(`\n3) PREÇO (price_consent)`);
  if (!p && !d.pretension) {
    console.log('   ✗ SEM PREÇO — `details.pricing` e `details.pretension` ausentes. Falta o consentimento de preço no Marketplace.');
  } else {
    console.log(`   ✓ pretensão: ${brl(d.pretension?.value)} ${d.pretension?.currency ?? ''}`);
    console.log(`     venda: ${JSON.stringify(p?.salePrice)} · aluguel: ${JSON.stringify(p?.rentPrice)} (${p?.rentPeriod ?? 'período desconhecido'})`);
    console.log(`     condomínio: ${JSON.stringify(p?.condoPrice)} · IPTU: ${JSON.stringify(p?.iptuList)}`);
  }

  // 4. Fotos / marca d'água
  const imgs: any[] = listing.media?.image ?? [];
  const capa = imgs.find((i) => i.isPrimary) ?? imgs[0];
  console.log(`\n4) FOTOS (no_watermark_consent)`);
  console.log(`   ${imgs.length} fotos · capa marcada: ${imgs.some((i) => i.isPrimary) ? 'sim' : 'não'} · condomínio: ${(listing.media?.imageCondo ?? []).length}`);
  const hosts = [...new Set(imgs.map((i) => { try { return new URL(i.url).host; } catch { return '?'; } }))];
  console.log(`   domínios das URLs: ${hosts.join(', ') || '-'}`);
  const pistas = imgs.filter((i) => /water|marca|wm[=_-]/i.test(String(i.url)) || i.urlWithWatermark);
  console.log(`   URLs com pista de marca d'água no endereço: ${pistas.length}`);
  if (capa?.url) {
    const res = await fetch(capa.url);
    const ct = res.headers.get('content-type') ?? '';
    const ext = ct.includes('png') ? 'png' : ct.includes('webp') ? 'webp' : 'jpg';
    const bin = Buffer.from(await res.arrayBuffer());
    const f = resolve(OUT, `${listing.propertyCode ?? CODIGO}-capa.${ext}`);
    writeFileSync(f, bin);
    console.log(`   capa baixada (${res.status}, ${(bin.length / 1024).toFixed(0)} KB) → ${f}`);
    console.log("   ⚠ Marca d'água não dá para detectar pela URL com certeza: abra a imagem e confira.");
  }

  // 5. Outros campos que o Catálogo usa
  const a = listing.address ?? {};
  console.log(`\n5) OUTROS CAMPOS`);
  console.log(`   código: ${listing.propertyCode} · id anúncio: ${listing.id} · título: ${listing.title}`);
  console.log(`   pretensões: ${JSON.stringify(listing.purposes)} · tipo: ${d.propertyType} · uso: ${d.usageType}`);
  console.log(`   quartos ${d.bedrooms} · suítes ${d.suites} · banheiros ${d.bathrooms} · vagas ${d.garage?.value} · área útil ${d.area?.valueUsable} / total ${d.area?.valueTotal}`);
  console.log(`   endereço (address_consent): "${a.unparsedAddress ?? ''}" · lat/long ${a.latitude ?? '-'} / ${a.longitude ?? '-'}`);
  console.log(`   descrição: ${d.description ? `${String(d.description).length} caracteres` : 'vazia'} · características: ${(d.features ?? []).length}`);
  console.log(`   atualizado em: ${d.updateAt ?? '-'} · filial (provider): ${provider?.agencyBranch ?? provider?.name ?? '-'}`);
  console.log(`   captador: ${listing.brokersCaptured?.name || '(vazio)'} · proprietários: ${(listing.owner ?? []).length}`);
}

main().catch((e) => { console.error('Falha:', e instanceof Error ? e.message : e); process.exit(1); });
