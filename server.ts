import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, constants as zlibConstants, gzipSync } from 'node:zlib';

const ROOT_DIR = resolve(fileURLToPath(new URL('.', import.meta.url)));
const DIST_DIR = resolve(ROOT_DIR, 'dist');
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const MAX_CACHED_BYTES = 4 * 1024 * 1024;
const COMPRESSION_MIN_BYTES = 512;

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

const COMPRESSIBLE_EXTS = new Set([
  '.html',
  '.js',
  '.mjs',
  '.css',
  '.json',
  '.svg',
  '.xml',
  '.txt',
  '.map',
  '.webmanifest',
  '.ttf',
  '.otf',
]);

interface CachedAsset {
  mtimeMs: number;
  contentType: string;
  compressible: boolean;
  raw: Buffer;
  gzip?: Buffer;
  br?: Buffer;
}

const assetCache = new Map<string, CachedAsset>();

function isInsideDist(targetPath: string): boolean {
  const resolvedTarget = resolve(targetPath);
  return resolvedTarget === DIST_DIR || resolvedTarget.startsWith(`${DIST_DIR}${sep}`);
}

function getCachedAsset(filePath: string, mtimeMs: number, normalizeNotFoundPaths = false): CachedAsset {
  const cacheKey = normalizeNotFoundPaths ? `${filePath}::root404` : filePath;
  const cached = assetCache.get(cacheKey);
  if (cached && cached.mtimeMs === mtimeMs) {
    return cached;
  }

  let raw = readFileSync(filePath);
  if (normalizeNotFoundPaths) {
    const html = raw
      .toString('utf-8')
      .replace(/(["'])\.\/assets\//g, '$1/assets/')
      .replace(/(["'])\.\/favicon\.svg/g, '$1/favicon.svg');
    raw = Buffer.from(html, 'utf-8');
  }

  const ext = extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] ?? 'application/octet-stream';
  const compressible = COMPRESSIBLE_EXTS.has(ext) && raw.length >= COMPRESSION_MIN_BYTES;

  const entry: CachedAsset = {
    mtimeMs,
    contentType,
    compressible,
    raw,
  };

  if (compressible) {
    entry.gzip = gzipSync(raw, { level: 6 });
    entry.br = brotliCompressSync(raw, {
      params: {
        [zlibConstants.BROTLI_PARAM_QUALITY]: 5,
      },
    });
  }

  assetCache.set(cacheKey, entry);
  return entry;
}

function pickEncoding(req: IncomingMessage, asset: CachedAsset): 'br' | 'gzip' | null {
  if (!asset.compressible) return null;
  const accept = String(req.headers['accept-encoding'] ?? '').toLowerCase();
  if (!accept) return null;
  if (/\bbr\b/.test(accept) && asset.br) return 'br';
  if (/\bgzip\b/.test(accept) && asset.gzip) return 'gzip';
  return null;
}

function sendFile(
  req: IncomingMessage,
  res: ServerResponse,
  filePath: string,
  statusCode = 200,
  cacheControl = 'public, max-age=3600',
  normalizeNotFoundPaths = false
): void {
  let stats;
  try {
    stats = statSync(filePath);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  if (stats.size <= MAX_CACHED_BYTES) {
    try {
      const asset = getCachedAsset(filePath, stats.mtimeMs, normalizeNotFoundPaths);
      const encoding = pickEncoding(req, asset);
      const body =
        encoding === 'br' && asset.br
          ? asset.br
          : encoding === 'gzip' && asset.gzip
            ? asset.gzip
            : asset.raw;

      const headers: Record<string, string | number> = {
        'Content-Type': asset.contentType,
        'Content-Length': body.length,
        'Cache-Control': cacheControl,
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      };

      if (asset.compressible) {
        headers.Vary = 'Accept-Encoding';
      }
      if (encoding) {
        headers['Content-Encoding'] = encoding;
      }

      res.writeHead(statusCode, headers);
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      res.end(body);
      return;
    } catch {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Internal Server Error');
      return;
    }
  }

  const ext = extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] ?? 'application/octet-stream';

  res.writeHead(statusCode, {
    'Content-Type': contentType,
    'Content-Length': stats.size,
    'Cache-Control': cacheControl,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  });

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  const stream = createReadStream(filePath);
  stream.on('error', () => {
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    }
    res.end('Internal Server Error');
  });
  stream.pipe(res);
}

const server = createServer((req, res) => {
  const method = req.method ?? 'GET';
  if (method !== 'GET' && method !== 'HEAD') {
    res.writeHead(405, {
      Allow: 'GET, HEAD',
      'Content-Type': 'text/plain; charset=utf-8',
    });
    res.end('Method Not Allowed');
    return;
  }

  const rawUrl = req.url ?? '/';
  const queryIndex = rawUrl.indexOf('?');
  const rawPathname = queryIndex >= 0 ? rawUrl.slice(0, queryIndex) : rawUrl;
  const rawQuery = queryIndex >= 0 ? rawUrl.slice(queryIndex) : '';

  let decodedPathname: string;
  try {
    decodedPathname = decodeURIComponent(rawPathname);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  if (decodedPathname === '/healthz' || decodedPathname === '/_ah/health') {
    const payload = '{"status":"ok"}';
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(payload),
      'Cache-Control': 'no-store',
    });
    res.end(method === 'HEAD' ? undefined : payload);
    return;
  }

  const normalizedRel = normalize(decodedPathname)
    .replace(/^(\.\.(\/|\\|$))+/, '')
    .replace(/^[/\\]+/, '');
  const candidatePath = resolve(DIST_DIR, normalizedRel);

  if (!isInsideDist(candidatePath)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  if (existsSync(candidatePath)) {
    const stats = statSync(candidatePath);
    if (stats.isDirectory()) {
      if (!rawPathname.endsWith('/')) {
        const cleanLocation = `${rawPathname.replace(/\/+$/, '')}/${rawQuery}`;
        res.writeHead(308, { Location: cleanLocation });
        res.end();
        return;
      }

      const indexFile = join(candidatePath, 'index.html');
      if (existsSync(indexFile) && statSync(indexFile).isFile()) {
        sendFile(req, res, indexFile, 200, 'no-cache');
        return;
      }
    } else if (stats.isFile()) {
      const isHashedAsset = normalizedRel.startsWith('assets/') || normalizedRel.startsWith(`assets${sep}`);
      const isHtml = extname(candidatePath).toLowerCase() === '.html';
      const cacheControl = isHtml
        ? 'no-cache'
        : isHashedAsset
          ? 'public, max-age=31536000, immutable'
          : 'public, max-age=3600';
      sendFile(req, res, candidatePath, 200, cacheControl);
      return;
    }
  }

  const notFoundHtml = resolve(DIST_DIR, '404.html');
  if (existsSync(notFoundHtml) && statSync(notFoundHtml).isFile()) {
    sendFile(req, res, notFoundHtml, 404, 'no-cache', true);
    return;
  }

  const fallbackHtml = resolve(DIST_DIR, 'index.html');
  if (existsSync(fallbackHtml) && statSync(fallbackHtml).isFile()) {
    sendFile(req, res, fallbackHtml, 200, 'no-cache', true);
    return;
  }

  res.writeHead(503, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Service Unavailable: build output missing');
});

server.listen(PORT, HOST, () => {
  console.log(`GVX Tech server listening on http://${HOST}:${PORT}`);
});

const shutdown = () => {
  server.close(() => {
    process.exit(0);
  });
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
