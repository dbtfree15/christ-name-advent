// A tiny static server for trying the app locally:  node scripts/serve.js [port]
// Serves the site/ folder at http://127.0.0.1:8080/ (or the port you give).
const http = require("http"), fs = require("fs"), path = require("path");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".png": "image/png", ".pdf": "application/pdf", ".webmanifest": "application/manifest+json" };
function serve(dir, port) {
  const server = http.createServer((req, res) => {
    let rel = decodeURIComponent(req.url.split("?")[0]);
    if (rel.endsWith("/")) rel += "index.html";
    const file = path.join(dir, path.normalize(rel));
    if (!file.startsWith(dir)) { res.writeHead(403).end(); return; }
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404).end("Not found"); return; }
      res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" }).end(buf);
    });
  });
  return new Promise(resolve => server.listen(port, "127.0.0.1", () => resolve(server)));
}
module.exports = { serve };
if (require.main === module) {
  const port = Number(process.argv[2]) || 8080;
  serve(path.join(__dirname, "..", "site"), port).then(() => console.log("Serving site/ at http://127.0.0.1:" + port + "/"));
}
