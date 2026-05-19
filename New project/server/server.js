const fs = require('fs');
const http = require('http');
const path = require('path');

const root = path.join(__dirname, '..');
const publicDir = path.join(root, 'client', 'public');
const srcDir = path.join(root, 'client', 'src');
const PORT = Number(process.env.PORT || 5000);

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp'
};

function resolveFile(urlPath) {
  const cleanPath = decodeURIComponent((urlPath || '/').split('?')[0]);

  if (cleanPath === '/api/health') {
    return null;
  }

  if (cleanPath.startsWith('/src/')) {
    return path.join(srcDir, cleanPath.replace('/src/', ''));
  }

  if (cleanPath === '/') {
    return path.join(publicDir, 'index.html');
  }

  return path.join(publicDir, cleanPath);
}

function isAllowed(file) {
  return file && (file.startsWith(publicDir) || file.startsWith(srcDir));
}

const server = http.createServer((req, res) => {
  if ((req.url || '').split('?')[0] === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({
      status: 'ok',
      app: 'AGRG Healthcare Demo',
      timestamp: new Date().toISOString()
    }));
    return;
  }

  let file = resolveFile(req.url);

  if (!isAllowed(file)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    file = path.join(publicDir, '404.html');
  }

  const ext = path.extname(file);
  res.writeHead(file.endsWith('404.html') ? 404 : 200, {
    'Content-Type': contentTypes[ext] || 'application/octet-stream'
  });
  fs.createReadStream(file).pipe(res);
});

server.listen(PORT, () => {
  console.log(`AGRG Healthcare Demo running at http://localhost:${PORT}`);
});
