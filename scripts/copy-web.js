const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "www");
const excluded = new Set([".git", ".github", "node_modules", "www", "android", "docs", "scripts"]);
const excludedFiles = new Set(["package.json", "package-lock.json", "capacitor.config.json"]);

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

function copyDirectory(source, destination, relative = "") {
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const rel = relative ? path.join(relative, entry.name) : entry.name;
    if (entry.name.startsWith(".") || excluded.has(entry.name) || excludedFiles.has(rel)) continue;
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
if (!fs.existsSync(path.join(output, "index.html"))) throw new Error("index.html missing; refusing incomplete app build.");

function injectIntoHtml(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) injectIntoHtml(file);
    else if (entry.isFile() && entry.name.toLowerCase() === "index.html") {
      let html = fs.readFileSync(file, "utf8");
      const style = '<link rel="stylesheet" href="android-app.css">';
      const script = '<script src="android-app.js" defer></script>';
      if (!html.includes(style) && /<\/head\s*>/i.test(html)) html = html.replace(/<\/head\s*>/i, style + "\n</head>");
      if (!html.includes(script) && /<\/body\s*>/i.test(html)) html = html.replace(/<\/body\s*>/i, script + "\n</body>");
      fs.writeFileSync(file, html);
    }
  }
}
injectIntoHtml(output);
console.log("Prepared isolated Android app assets; original website files were not modified.");