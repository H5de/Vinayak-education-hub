const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "www");
const excluded = new Set([
  ".git", ".github", "node_modules", "www", "android", "docs", "scripts"
]);
const excludedFiles = new Set([
  "package.json", "package-lock.json", "capacitor.config.json"
]);

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

function copyDirectory(source, destination, relative = "") {
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const rel = relative ? path.join(relative, entry.name) : entry.name;
    if (entry.name.startsWith(".") || excluded.has(entry.name)) continue;
    if (excludedFiles.has(rel) || excludedFiles.has(entry.name)) continue;

    const from = path.join(source, entry.name);
    const to = path.join(destination, entry.name);

    if (entry.isDirectory()) {
      fs.mkdirSync(to, { recursive: true });
      copyDirectory(from, to, rel);
    } else if (entry.isFile()) {
      fs.copyFileSync(from, to);
    }
  }
}

copyDirectory(root, output);
if (!fs.existsSync(path.join(output, "index.html"))) {
  throw new Error("index.html was not copied; refusing to build an incomplete app.");
}
console.log("Website files copied to www/ for Capacitor.");
