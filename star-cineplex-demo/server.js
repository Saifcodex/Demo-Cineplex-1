const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.css': 'text/css' };

function makeSeats(showId) {
  const rows = 'ABCDEFGHJKLMNPQRS'.split(''), seats = [];
  for (const r of rows) for (let n = 1; n <= 22; n++) {
    const rec = r === 'K' || r === 'F';
    seats.push({ row: r, number: n, isAvailable: true, category: rec ? 'Semi Recliner' : 'Premium', price: rec ? 750 : 600 });
  }
  return { showId, seats };
}

http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const urlPath = req.url.split('?')[0];

  if (req.method === 'GET' && urlPath === '/api/admin/ping') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end('{"ok":true}');
  }

  if (req.method === 'POST' && urlPath === '/api/admin/save') {
    let body = '';
    req.on('data', c => body += c);
    req.on('end', () => {
      try {
        const d = JSON.parse(body);
        fs.writeFileSync(path.join(ROOT, 'inventory/api/movies'), JSON.stringify(d.movies, null, 2));
        fs.writeFileSync(path.join(ROOT, 'inventory/api/shows'), JSON.stringify(d.shows, null, 2));
        if (d.newShowId) {
          fs.writeFileSync(path.join(ROOT, 'inventory/api/availability', d.newShowId), JSON.stringify(makeSeats(d.newShowId)));
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end('{"ok":true}');
      } catch (e) {
        res.writeHead(500); res.end(String(e));
      }
    });
    return;
  }

  let file = path.join(ROOT, urlPath === '/' ? 'index.html' : urlPath);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404); return res.end('Not found');
  }
  const ext = path.extname(file);
  const ct = MIME[ext] || (urlPath.includes('/inventory/api/') ? 'application/json' : 'text/plain');
  res.writeHead(200, { 'Content-Type': ct, 'Cache-Control': 'no-store' });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => console.log('Demo Cineplex running at http://localhost:' + PORT));
