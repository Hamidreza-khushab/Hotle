import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const root = process.argv[2] || '.';
const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8' };
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', 'http://localhost');
  let path = normalize(url.pathname === '/' ? '/index.html' : url.pathname);
  if (!extname(path)) path = '/index.html';
  try { const file = await readFile(join(root, path)); res.writeHead(200, {'content-type': types[extname(path)] || 'text/plain'}); res.end(file); }
  catch { const file = await readFile(join(root, 'index.html')); res.writeHead(200, {'content-type': types['.html']}); res.end(file); }
});
server.listen(5173, '0.0.0.0', () => console.log('Olymaris template running at http://localhost:5173'));
