/*
 * Tiny local server for Lingotran (Shopkeeper + Sound Mechanics). No extra packages.
 * Run:  double-click start-lingotran.bat   (or: node sound-mechanics/server.js)
 *
 *   Laptop:            http://localhost:5500
 *   Phone (same Wi-Fi): http://<laptop's Wi-Fi address>:5500   – printed when it starts
 *   Both links as JSON: http://localhost:5500/__links
 *
 * Why a server? Browsers only allow the microphone on https:// pages or on
 * http://localhost – not on files opened by double-clicking (file://).
 */
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');

const PORT = Number(process.env.PORT) || 5500;
// Serves the WHOLE project folder (Shopkeeper page + sound-mechanics/), so both work together.
const ROOT = path.resolve(__dirname, '..');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ico': 'image/x-icon', '.md': 'text/plain; charset=utf-8'
};

// The laptop's addresses on the local Wi-Fi / network (what a phone can reach)
function lanLinks() {
  const links = [];
  Object.values(os.networkInterfaces()).forEach((list) => (list || []).forEach((a) => {
    if (a.family === 'IPv4' && !a.internal) links.push(`http://${a.address}:${PORT}`);
  }));
  return links;
}

http.createServer((req, res) => {
  let urlPath = decodeURIComponent(req.url.split('?')[0]);
  if (urlPath === '/__links') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-cache' });
    return res.end(JSON.stringify({ laptop: `http://localhost:${PORT}`, phone: lanLinks() }, null, 2));
  }
  if (urlPath === '/') urlPath = '/index.html';
  const file = path.normalize(path.join(ROOT, urlPath));
  if (!file.startsWith(ROOT + path.sep) && file !== ROOT) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
}).listen(PORT, '0.0.0.0', () => {
  console.log('\n  Lingotran (Shopkeeper + Sound Mechanics) is running:\n');
  console.log(`  Laptop (Chrome):     http://localhost:${PORT}`);
  const lan = lanLinks();
  if (lan.length) lan.forEach((l) => console.log(`  Phone (same Wi-Fi):  ${l}`));
  else console.log('  Phone: no Wi-Fi network found on this laptop.');
  console.log('\n  Keep this window open. Press Ctrl+C to stop.\n');
}).on('error', (e) => {
  if (e.code === 'EADDRINUSE') console.error(`Port ${PORT} is busy – Lingotran is probably already running. Open http://localhost:${PORT}`);
  else console.error(e);
});
