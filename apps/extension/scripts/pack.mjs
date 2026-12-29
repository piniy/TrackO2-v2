// Zips the built extension into the website's downloads. MPL-2.0 sources travel with it.
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { zipSync } from "fflate";

const root = new URL("../", import.meta.url);
const { version } = JSON.parse(readFileSync(new URL("package.json", root), "utf8"));
const files = {};

function add(path, name) {
  const url = new URL(path, root);
  if (!statSync(url).isDirectory()) return void (files[`tracko2-extension/${name}`] = readFileSync(url));
  for (const child of readdirSync(url)) add(`${path}/${child}`, name ? `${name}/${child}` : child);
}

add(".output/chrome-mv3", "");
for (const path of ["LICENSE", "NOTICE.md"]) add(path, path);
for (const path of ["src/capture", "src/providers", "src/messaging.ts"]) add(path, `source/${path}`);

const out = new URL("../web/public/downloads/", root);
mkdirSync(out, { recursive: true });
writeFileSync(new URL(`tracko2-extension-${version}.zip`, out), zipSync(files));
