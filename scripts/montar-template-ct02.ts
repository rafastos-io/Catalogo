/**
 * Monta templates/ct02-rodape-editorial/html.html a partir de fonte/:
 * CSS, fontes (woff2) e logo viram inline (data URI), porque o render bloqueia
 * qualquer requisição externa. Logo e CRECI são fixos do Grupo Urban.
 *
 *   npx tsx scripts/montar-template-ct02.ts
 *
 * Atenção: mudar o html.html gerado muda a assinatura da arte → todas as capas
 * são regeradas no próximo pipeline.
 */
import { readFileSync, writeFileSync } from 'fs';
import { join, resolve } from 'path';

const DIR = resolve(import.meta.dirname, '..', 'templates', 'ct02-rodape-editorial');
const FONTE = join(DIR, 'fonte');
const CRECI = '32734-J';

const dataUri = (arq: string, mime: string) =>
  `data:${mime};base64,${readFileSync(join(FONTE, arq)).toString('base64')}`;

const css = readFileSync(join(FONTE, 'estilo.css'), 'utf8').replace(
  /url\('(fontes\/[^']+\.woff2)'\)/g,
  (_m, arq: string) => `url('${dataUri(arq, 'font/woff2')}')`,
);

const html = readFileSync(join(FONTE, 'template.html'), 'utf8')
  .replace('<link rel="stylesheet" href="estilo.css">', () => `<style>\n${css}</style>`)
  .replace('{{logo_url}}', () => dataUri('logos/grupo-urban.svg', 'image/svg+xml'))
  .replace('{{creci}}', CRECI);

if (/href="estilo\.css"|url\('fontes\//.test(html)) throw new Error('sobrou referência externa no template');
writeFileSync(join(DIR, 'html.html'), html);
console.log(`ok: ${join(DIR, 'html.html')} (${Math.round(html.length / 1024)} KB)`);
