/** Preview / Coolify: não roda sync, capas de produção nem SFTP. */
export function isSyncDesligado(): boolean {
  const v = (process.env.SYNC_DESLIGADO ?? '').trim().toLowerCase();
  return v === '1' || v === 'true' || v === 'yes';
}

export function listenPort(): number {
  const n = Number(process.env.PORT);
  return Number.isFinite(n) && n > 0 ? n : 3000;
}

export function feedOutDir(): string {
  return process.env.FEED_OUT_DIR?.trim() || 'out';
}

export function capasConcurrency(): number {
  const n = Number(process.env.CAPAS_CONCURRENCY);
  // Default 1: Hostinger SFTP não aguenta uploads paralelos (handshake/auth ban).
  return Number.isFinite(n) && n > 0 ? Math.min(n, 2) : 1;
}

/** Formato do JPG de capa. Padrão 1:1 — o catálogo da Meta corta 4:5. */
export function capasFormato(): string {
  const v = process.env.CAPAS_FORMATO?.trim();
  return v || '1080x1080';
}

/**
 * De onde vêm os imóveis: `kenlo` (Open API, padrão quando há KENLO_API_KEY)
 * ou `xml` (feed do Gaia, legado). FONTE_IMOVEIS força uma das duas.
 */
export function fonteImoveis(): 'kenlo' | 'xml' {
  const v = (process.env.FONTE_IMOVEIS ?? '').trim().toLowerCase();
  if (v === 'kenlo' || v === 'xml') return v;
  return process.env.KENLO_API_KEY?.trim() ? 'kenlo' : 'xml';
}
