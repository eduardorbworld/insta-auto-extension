import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { zipSync, unzipSync } from "fflate";
const out = path.resolve(process.argv[2] || "output");
fs.mkdirSync(out, { recursive: true });
const manifest = JSON.parse(fs.readFileSync("manifest.json", "utf8"));
const files = {};
function add(name) {
  const stat = fs.statSync(name);
  if (stat.isDirectory())
    for (const child of fs.readdirSync(name)) add(name + "/" + child);
  else files[name] = new Uint8Array(fs.readFileSync(name));
}
for (const name of [
  "manifest.json",
  "index.html",
  "background.js",
  "assets",
  "icons",
  "branding",
  "README.md",
  "LICENSE",
  "PRIVACY.md",
  "SECURITY.md",
  "THIRD_PARTY_NOTICES.md",
  "INSTALLATION.md",
  "CHANGELOG.md",
  "AUDIT-v1.2.0.md",
])
  add(name);
const bytes = zipSync(files, { level: 6 }),
  decoded = unzipSync(bytes);
for (const [name, data] of Object.entries(files))
  if (!Buffer.from(decoded[name]).equals(Buffer.from(data)))
    throw Error("ZIP mismatch " + name);
const name = `nao-seguidores-free-v${manifest.version}.zip`;
fs.writeFileSync(path.join(out, name), bytes);
fs.writeFileSync(
  path.join(out, name + ".sha256"),
  createHash("sha256").update(bytes).digest("hex") + "  " + name + "\n",
);
console.log(
  name,
  bytes.length,
  "bytes;",
  Object.keys(files).length,
  "entries verified",
);
