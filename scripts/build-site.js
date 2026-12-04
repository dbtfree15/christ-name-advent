// Builds the web app: src/template.html + src/data.js + src/music.js -> site/index.html
//
//   node scripts/build-site.js             the self-hosted app in site/
//   node scripts/build-site.js --artifact out.html
//                                           a single-file copy for a Claude artifact, which
//                                           saves progress to the viewer's Claude account
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const template = fs.readFileSync(path.join(root, "src/template.html"), "utf8");
const dataSrc = fs.readFileSync(path.join(root, "src/data.js"), "utf8").trim();
const musicSrc = fs.readFileSync(path.join(root, "src/music.js"), "utf8").trim();
// Catch a typo in a name before it ships: every key in music.js must be one of the fifty names.
const names = new Set(new Function(dataSrc + "; return D;")().map(e => e.n));
const music = new Function(musicSrc + "; return MUSIC;")();
for (const [name, items] of Object.entries(music)) {
  if (!names.has(name)) throw new Error("src/music.js has music for \"" + name + "\", which is not a name in src/data.js");
  for (const x of items) if (!x.t || !x.w || !(x.u || x.y) || (x.u && !(x.b && x.n))) throw new Error("src/music.js: incomplete item under \"" + name + "\"");
}
const data = dataSrc + "\n" + musicSrc;
for (const marker of ["/*DATA*/", "<!--PWA-->", "const SELFHOST = false;"]) {
  if (!template.includes(marker)) throw new Error("src/template.html is missing its " + marker + " marker");
}
const page = template.replace("/*DATA*/", () => data);
const pwa = `<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#1f4d3a">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Names of Christ">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">`;
const i = process.argv.indexOf("--artifact");
if (i > 0) {
  const out = process.argv[i + 1];
  if (!out) throw new Error("--artifact needs an output file");
  fs.writeFileSync(out, page.replace("<!--PWA-->\n", ""));
  console.log("wrote", out);
} else {
  const out = path.join(root, "site/index.html");
  fs.writeFileSync(out, page.replace("<!--PWA-->", () => pwa).replace("const SELFHOST = false;", "const SELFHOST = true;"));
  console.log("wrote", path.relative(root, out), fs.statSync(out).size, "bytes");
}
