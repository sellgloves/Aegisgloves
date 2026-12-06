import { createHash, timingSafeEqual } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createServer, request } from 'node:http';

const [hostname, passwordFile] = process.argv.slice(2);
if (!hostname || !/^[a-z\d-]+\.trycloudflare\.com$/.test(hostname) || !passwordFile) {
  throw new Error('Specify the Quick Tunnel hostname and the local password file.');
}
const password = readFileSync(passwordFile, 'utf8').trim();
if (!/^[A-Za-z\d_-]{32,}$/.test(password)) throw new Error('Invalid remote access password.');

const publicOrigin = 'https://' + hostname;
const localOrigin = 'http://127.0.0.1:3841';
const digest = value => createHash('sha256').update(value).digest();
const authorization = digest('Basic ' + Buffer.from('office:' + password).toString('base64'));

createServer((req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Referrer-Policy', 'no-referrer');
  if (req.headers.host !== hostname || !req.url.startsWith('/') || req.url.startsWith('//')) {
    res.writeHead(421).end();
    return;
  }
  if (req.headers['x-forwarded-proto'] !== 'https') {
    res.writeHead(308, { Location: publicOrigin + req.url }).end();
    return;
  }
  if (!timingSafeEqual(digest(req.headers.authorization ?? ''), authorization)) {
    res.writeHead(401, { 'WWW-Authenticate': 'Basic realm="Trade HQ", charset="UTF-8"' }).end('Sign-in required.');
    return;
  }
  if (req.method !== 'GET' && (req.method !== 'POST' || req.headers.origin !== publicOrigin)) {
    res.writeHead(403).end();
    return;
  }
  if (req.method === 'GET' && new URL(publicOrigin + req.url).pathname === '/api/events') {
    // Quick Tunnels do not support SSE. The office falls back to polling.
    res.writeHead(204).end();
    return;
  }

  const headers = {};
  if (req.method === 'POST') {
    headers.origin = localOrigin;
    headers['content-type'] = req.headers['content-type'] ?? 'application/octet-stream';
    if (req.headers['content-length']) headers['content-length'] = req.headers['content-length'];
  }
  const upstream = request(localOrigin, { path: req.url, method: req.method, headers }, result => {
    res.writeHead(result.statusCode, result.headers);
    result.pipe(res);
  });
  upstream.on('error', () => {
    if (!res.headersSent) res.writeHead(502).end('The office service is unavailable.');
    else res.destroy();
  });
  res.on('close', () => upstream.destroy());
  req.pipe(upstream);
}).listen(3842, '127.0.0.1');
