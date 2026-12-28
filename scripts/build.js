// npm run build: copies the game to dist/ and fills in the list of files to keep for offline play.
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const root = path.join(__dirname, ".."), dist = path.join(root, "dist");
const files = ["index.html", "sudoku.html", "murder.html", "manifest.webmanifest"];
for (const d of ["css", "js", "icons"]) for (const f of fs.readdirSync(path.join(root, d)).sort()) if (f[0] !== ".") files.push(d + "/" + f);

/* everything a page asks for must be in the build */
for (const page of files.filter((f) => f.endsWith(".html")))
  for (const m of fs.readFileSync(path.join(root, page), "utf8").matchAll(/(?:src|href)="([^"#:]+)"/g))
    if (!files.includes(m[1])) throw new Error(`${page} needs ${m[1]}, which is not in the build`);

fs.rmSync(dist, { recursive: true, force: true });
const hash = crypto.createHash("sha256");
for (const f of files) {
  const data = fs.readFileSync(path.join(root, f));
  hash.update(f).update(data);
  fs.mkdirSync(path.dirname(path.join(dist, f)), { recursive: true });
  fs.writeFileSync(path.join(dist, f), data);
}
const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
const version = hash.update(sw).digest("hex").slice(0, 12);
fs.writeFileSync(path.join(dist, "sw.js"), sw.replace("__VERSION__", version).replace("['__ASSETS__']", JSON.stringify(["./", ...files])));
fs.writeFileSync(path.join(dist, ".nojekyll"), "");
console.log(`dist/ ready: ${files.length + 1} files, version ${version}`);
