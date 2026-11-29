// Post-export fixes for static hosting (Hostinger / any Apache or CDN).
//
// Next 16's client requests segment-prefetch payloads as flat files
//   /ar/about/__next.$d$locale.about.__PAGE__.txt
// (see next/dist/shared/lib/segment-cache/segment-value-encoding.js →
//  convertSegmentPathToStaticExportFilename), but the exporter writes them nested:
//   /ar/about/__next.$d$locale/about/__PAGE__.txt
// This copies every nested payload to the flat name the client asks for, so
// client-side navigation and prefetching work without 404s.
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");
if (!fs.existsSync(OUT)) {
  console.error("postbuild: ./out not found — run `next build` first.");
  process.exit(1);
}

let created = 0;

function walkFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walkFiles(p) : [p];
  });
}

function visit(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const full = path.join(dir, e.name);
    if (e.name.startsWith("__next.")) {
      for (const file of walkFiles(full)) {
        const rel = path.relative(full, file).split(path.sep).join(".");
        const flat = path.join(dir, `${e.name}.${rel}`);
        if (!fs.existsSync(flat)) {
          fs.copyFileSync(file, flat);
          created++;
        }
      }
    } else if (e.name !== "_next") {
      visit(full);
    }
  }
}

visit(OUT);
console.log(`postbuild: created ${created} flat segment payload files.`);

if (!fs.existsSync(path.join(OUT, ".htaccess"))) {
  fs.copyFileSync(path.resolve("public/.htaccess"), path.join(OUT, ".htaccess"));
  console.log("postbuild: copied .htaccess");
}
