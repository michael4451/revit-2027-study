// Local preview under a sub-path, like GitHub Pages. Run: node tools/serve.js
const http = require('http'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
http.createServer((q, s) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  if (!p.startsWith('/study/')) { s.writeHead(302, { Location: '/study/' }); return s.end(); }
  const f = path.join(root, p.slice(7) || 'index.html');
  if (!f.startsWith(root + path.sep)) { s.writeHead(403); return s.end(); }
  fs.readFile(f, (e, d) => { s.writeHead(e ? 404 : 200, { 'Content-Type': T[path.extname(f)] || 'text/plain' }); s.end(e ? 'Not found' : d); });
}).listen(8127, '127.0.0.1');
