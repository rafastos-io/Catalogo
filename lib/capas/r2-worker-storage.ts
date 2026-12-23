// Storage de capas no Cloudflare R2, via o Worker `infra/capas-worker`.
// A VPS não fala S3: envia por HTTPS ao Worker com Authorization: Bearer <R2_UPLOAD_TOKEN>.
// O mesmo Worker serve as capas publicamente (domínio grátis *.workers.dev).
//
// Env: R2_WORKER_URL (ex.: https://capas-urban.<conta>.workers.dev), R2_UPLOAD_TOKEN.

function cfg(): { base: string; token: string } {
  const base = (process.env.R2_WORKER_URL ?? '').trim().replace(/\/+$/, '');
  const token = (process.env.R2_UPLOAD_TOKEN ?? '').trim();
  if (!base || !token) throw new Error('R2_WORKER_URL e R2_UPLOAD_TOKEN são obrigatórios com STORAGE_BACKEND=r2');
  return { base, token };
}

const TIMEOUT_MS = 60_000;

async function chamar(method: string, path: string, body?: Buffer, contentType?: string): Promise<Response> {
  const { base, token } = cfg();
  let ultimoErro: unknown;
  for (let tentativa = 1; tentativa <= 3; tentativa++) {
    try {
      const res = await fetch(`${base}/${path}`, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          ...(contentType ? { 'Content-Type': contentType } : {}),
        },
        body: body ? new Uint8Array(body) : undefined,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (res.status >= 500 && tentativa < 3) {
        ultimoErro = new Error(`R2 ${method} ${path} → HTTP ${res.status}`);
      } else {
        return res;
      }
    } catch (err) {
      ultimoErro = err;
    }
    await new Promise((r) => setTimeout(r, 1000 * tentativa));
  }
  throw ultimoErro instanceof Error ? ultimoErro : new Error(String(ultimoErro));
}

export function publicUrlFor(key: string): string {
  return `${cfg().base}/${encodeURIComponent(key)}`;
}

export async function uploadBuffer(key: string, buf: Buffer, contentType = 'image/jpeg'): Promise<string> {
  const res = await chamar('PUT', encodeURIComponent(key), buf, contentType);
  if (!res.ok) throw new Error(`R2 upload ${key} → HTTP ${res.status}: ${(await res.text()).slice(0, 120)}`);
  return publicUrlFor(key);
}

export async function objectExists(key: string): Promise<boolean> {
  try {
    const res = await fetch(publicUrlFor(key), { method: 'HEAD', signal: AbortSignal.timeout(15_000) });
    return res.status === 200;
  } catch {
    return false;
  }
}

export async function deleteObject(key: string): Promise<void> {
  const res = await chamar('DELETE', encodeURIComponent(key));
  if (!res.ok && res.status !== 404) throw new Error(`R2 delete ${key} → HTTP ${res.status}`);
}

export async function listAllKeys(): Promise<string[]> {
  const keys: string[] = [];
  let cursor: string | null = null;
  do {
    const res = await chamar('GET', `_list${cursor ? `?cursor=${encodeURIComponent(cursor)}` : ''}`);
    if (!res.ok) throw new Error(`R2 list → HTTP ${res.status}`);
    const body = (await res.json()) as { keys: string[]; cursor: string | null };
    keys.push(...body.keys);
    cursor = body.cursor;
  } while (cursor);
  return keys;
}
