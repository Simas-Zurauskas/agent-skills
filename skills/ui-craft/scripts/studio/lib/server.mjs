// A small static file server on 127.0.0.1. Pages that load modules, JSON or textures do not work from file://.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, relative, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary',
};

function send(file, request, response) {
  const { size } = statSync(file);
  response.setHeader('content-type', TYPES[extname(file).toLowerCase()] || 'application/octet-stream');
  response.setHeader('cache-control', 'no-store');
  response.setHeader('accept-ranges', 'bytes');
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range || ''); // Safari plays video only from a server that answers ranges
  if (range && (range[1] || range[2])) {
    const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (start > end) {
      response.writeHead(416, { 'content-range': `bytes */${size}` });
      return response.end();
    }
    response.writeHead(206, { 'content-range': `bytes ${start}-${end}/${size}`, 'content-length': end - start + 1 });
    return createReadStream(file, { start, end }).pipe(response);
  }
  response.setHeader('content-length', size);
  return createReadStream(file).pipe(response);
}

/**
 * Serves folders. `mounts` maps a URL prefix to a folder ({ '/': root }), or to a function (url, response) that answers itself.
 * Returns { url, close }. The longest matching prefix wins.
 */
export async function serve(mounts, port = 0) {
  const prefixes = Object.keys(mounts).sort((a, b) => b.length - a.length);
  const server = createServer(async (request, response) => {
    try {
      const url = new URL(request.url, 'http://localhost');
      const path = decodeURIComponent(url.pathname);
      const prefix = prefixes.find((p) => path.startsWith(p));
      const target = mounts[prefix];
      if (typeof target === 'function') return await target(url, response);
      if (target) {
        const root = resolve(target);
        let file = resolve(root, `.${sep}${path.slice(prefix.length)}`);
        if (file === root || file.startsWith(root.endsWith(sep) ? root : root + sep)) {
          if (existsSync(file) && statSync(file).isDirectory()) {
            if (!path.endsWith('/')) {
              response.writeHead(301, { location: `${url.pathname}/${url.search}` }); // relative links need the closing slash
              return response.end();
            }
            file = join(file, 'index.html');
          }
          if (existsSync(file)) return send(file, request, response);
        }
      }
      response.writeHead(404).end('not found');
    } catch (error) {
      if (!response.headersSent) response.writeHead(500);
      response.end(String(error.message));
    }
  });
  await new Promise((ok, fail) => {
    server.once('error', fail);
    server.listen(port, '127.0.0.1', ok);
  });
  return {
    url: `http://127.0.0.1:${server.address().port}`,
    close: () => new Promise((ok) => {
      server.close(ok);
      server.closeAllConnections();
    }),
  };
}

/** The folder a page may load files from: the nearest parent that is a project, else the page's own folder. */
function projectRoot(file) {
  for (let dir = dirname(file); dir !== dirname(dir); dir = dirname(dir)) {
    if (['package.json', '.git', 'SKILL.md'].some((name) => existsSync(join(dir, name)))) return dir;
  }
  return dirname(file);
}

/** Accepts a URL or a file path (with ?query or #hash) and returns { url, close }; a file is served from its project folder. */
export async function openTarget(target) {
  if (/^(https?|data|about):/.test(target)) return { url: target, close: async () => {} };
  const [, path, tail] = /^([^?#]*)(.*)$/.exec(target);
  const file = resolve(path);
  if (!existsSync(file)) throw new Error(`no such page: ${path}`);
  const root = projectRoot(file);
  const server = await serve({ '/': root });
  const route = relative(pathToFileURL(root).pathname, pathToFileURL(file).pathname);
  return { url: `${server.url}/${route}${tail}`, close: server.close };
}
