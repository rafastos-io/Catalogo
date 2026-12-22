/**
 * Roda uma vez o sync de imóveis pela Kenlo Open API (só GET na Kenlo; grava no Turso).
 *
 *   npm run sync:kenlo
 *
 * Variáveis: TURSO_DATABASE_URL, TURSO_AUTH_TOKEN, KENLO_API_KEY, KENLO_USER_INFO,
 * KENLO_AGENCY_ID (padrão 61766), KENLO_API_BASE (opcional), KENLO_MAX_CHAMADAS (padrão 40).
 */
import { existsSync, readFileSync } from 'fs';
import { syncImoveisFromKenlo } from '../lib/sync/kenlo-api.js';

if (existsSync('.env')) {
  for (const line of readFileSync('.env', 'utf8').split(/\r?\n/)) {
    const t = line.trim();
    const i = t.indexOf('=');
    if (!t || t.startsWith('#') || i < 0) continue;
    process.env[t.slice(0, i).trim()] ||= t.slice(i + 1).trim();
  }
}

syncImoveisFromKenlo()
  .then((r) => {
    console.log(JSON.stringify(r));
    process.exit(r.errors > 0 ? 1 : 0);
  })
  .catch((err) => {
    console.error('[sync-kenlo] Falhou:', err instanceof Error ? err.message : err);
    process.exit(1);
  });
