const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");

const root = path.resolve(__dirname, "..");
const source = path.join(root, "logo.webp");
const assets = path.join(root, "assets");
const destination = path.join(assets, "icon.png");

async function main() {
  if (!fs.existsSync(source)) throw new Error("The existing logo.webp file is missing.");
  fs.mkdirSync(assets, { recursive: true });
  // Keep the original Shree logo intact, add white padding for launcher icon masks.
  await sharp(source)
    .resize(900, 900, { fit: "contain", background: "#ffffff" })
    .extend({ top: 62, bottom: 62, left: 62, right: 62, background: "#ffffff" })
    .resize(1024, 1024, { fit: "contain", background: "#ffffff" })
    .png()
    .toFile(destination);
  console.log("Created 1024x1024 Android icon source from the existing Shree logo.");
}
main().catch((error) => { console.error(error); process.exit(1); });
