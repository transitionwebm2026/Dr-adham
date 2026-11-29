// Generates brand assets from "Adham logo.png" using pure JS (no native binaries).
// Run: npm run brand
import fs from "node:fs";
import path from "node:path";
import { PNG } from "pngjs";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "Adham logo.png");
const OUT_BRAND = path.join(ROOT, "public", "brand");
const OUT_APP = path.join(ROOT, "src", "app");
fs.mkdirSync(OUT_BRAND, { recursive: true });
fs.mkdirSync(OUT_APP, { recursive: true });

const src = PNG.sync.read(fs.readFileSync(SRC));

const lum = (r, g, b) => (0.299 * r + 0.587 * g + 0.114 * b) / 255;

/** Bounding box of visible pixels inside a row range. */
function bbox(img, y0, y1) {
  let minX = img.width, minY = img.height, maxX = -1, maxY = -1;
  for (let y = y0; y < y1; y++) {
    for (let x = 0; x < img.width; x++) {
      const i = (y * img.width + x) * 4;
      if (img.data[i + 3] > 24) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  return { x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1 };
}

function crop(img, { x, y, w, h }) {
  const out = new PNG({ width: w, height: h });
  for (let yy = 0; yy < h; yy++) {
    img.data.copy(out.data, yy * w * 4, ((y + yy) * img.width + x) * 4, ((y + yy) * img.width + x + w) * 4);
  }
  return out;
}

/** Place an image centered on a transparent square canvas with padding ratio. */
function squarePad(img, padRatio = 0.08) {
  const side = Math.round(Math.max(img.width, img.height) * (1 + padRatio * 2));
  const out = new PNG({ width: side, height: side });
  out.data.fill(0);
  const ox = Math.round((side - img.width) / 2);
  const oy = Math.round((side - img.height) / 2);
  for (let y = 0; y < img.height; y++) {
    img.data.copy(out.data, ((oy + y) * side + ox) * 4, y * img.width * 4, (y + 1) * img.width * 4);
  }
  return out;
}

/** Area-averaging downscale with premultiplied alpha. */
function resize(img, dw, dh) {
  const out = new PNG({ width: dw, height: dh });
  const sx = img.width / dw, sy = img.height / dh;
  for (let y = 0; y < dh; y++) {
    const y0 = y * sy, y1 = y0 + sy;
    for (let x = 0; x < dw; x++) {
      const x0 = x * sx, x1 = x0 + sx;
      let r = 0, g = 0, b = 0, a = 0, wsum = 0;
      for (let yy = Math.floor(y0); yy < Math.ceil(y1); yy++) {
        const wy = Math.min(yy + 1, y1) - Math.max(yy, y0);
        for (let xx = Math.floor(x0); xx < Math.ceil(x1); xx++) {
          const wx = Math.min(xx + 1, x1) - Math.max(xx, x0);
          const w = wx * wy;
          const i = (Math.min(yy, img.height - 1) * img.width + Math.min(xx, img.width - 1)) * 4;
          const al = img.data[i + 3] / 255;
          r += img.data[i] * al * w;
          g += img.data[i + 1] * al * w;
          b += img.data[i + 2] * al * w;
          a += al * w;
          wsum += w;
        }
      }
      const o = (y * dw + x) * 4;
      const A = a / wsum;
      out.data[o] = A ? Math.round(r / a) : 0;
      out.data[o + 1] = A ? Math.round(g / a) : 0;
      out.data[o + 2] = A ? Math.round(b / a) : 0;
      out.data[o + 3] = Math.round(A * 255);
    }
  }
  return out;
}

/** Single-colour line-art version: dark strokes -> color, light fills -> transparent. */
function lineArt(img, [cr, cg, cb]) {
  const out = new PNG({ width: img.width, height: img.height });
  for (let i = 0; i < img.data.length; i += 4) {
    const L = lum(img.data[i], img.data[i + 1], img.data[i + 2]);
    const strength = Math.min(1, Math.max(0, (1 - L) / 0.82));
    out.data[i] = cr;
    out.data[i + 1] = cg;
    out.data[i + 2] = cb;
    out.data[i + 3] = Math.round(img.data[i + 3] * Math.pow(strength, 0.9));
  }
  return out;
}

/** Composite fg (with alpha) onto an opaque background image at (ox, oy). */
function composite(bg, fg, ox, oy) {
  for (let y = 0; y < fg.height; y++) {
    for (let x = 0; x < fg.width; x++) {
      const bx = ox + x, by = oy + y;
      if (bx < 0 || by < 0 || bx >= bg.width || by >= bg.height) continue;
      const fi = (y * fg.width + x) * 4, bi = (by * bg.width + bx) * 4;
      const a = fg.data[fi + 3] / 255;
      for (let c = 0; c < 3; c++) bg.data[bi + c] = Math.round(fg.data[fi + c] * a + bg.data[bi + c] * (1 - a));
      bg.data[bi + 3] = 255;
    }
  }
  return bg;
}

function solid(w, h, fn) {
  const img = new PNG({ width: w, height: h });
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const [r, g, b] = fn(x, y);
      const i = (y * w + x) * 4;
      img.data[i] = r; img.data[i + 1] = g; img.data[i + 2] = b; img.data[i + 3] = 255;
    }
  return img;
}

const write = (img, file) => {
  fs.writeFileSync(file, PNG.sync.write(img));
  console.log("✓", path.relative(ROOT, file), `${img.width}x${img.height}`);
};

// 1) Mark only (rows above the wordmark)
const markBox = bbox(src, 0, 672);
const mark = crop(src, markBox);
const markSq = squarePad(mark, 0.04);
write(resize(markSq, 320, 320), path.join(OUT_BRAND, "logo-mark.png"));
const light = lineArt(markSq, [245, 247, 250]);
write(resize(light, 320, 320), path.join(OUT_BRAND, "logo-mark-light.png"));

// 2) Full lockup (for schema / downloads)
const fullBox = bbox(src, 0, src.height);
const full = crop(src, fullBox);
const fw = 640;
write(resize(full, fw, Math.round((full.height / full.width) * fw)), path.join(OUT_BRAND, "logo-full.png"));

// 3) App icons (mark on canvas colour so it works on dark & light tabs)
const lerp = (a, b, t) => Math.round(a + (b - a) * t);
for (const [size, file] of [[192, "icon.png"], [180, "apple-icon.png"]]) {
  const bg = solid(size, size, () => [245, 247, 250]);
  const inner = Math.round(size * 0.86);
  composite(bg, resize(markSq, inner, inner), Math.round((size - inner) / 2), Math.round((size - inner) / 2));
  write(bg, path.join(OUT_APP, file));
}

// 4) Open Graph image 1200x630: plum -> steel-blue gradient + light mark
const W = 1200, H = 630;
const plum = [35, 24, 36], teal = [73, 113, 156];
const og = solid(W, H, (x, y) => {
  const t = Math.min(1, Math.max(0, (x / W) * 0.75 + (y / H) * 0.25));
  // soft radial glow on the right
  const dx = (x - W * 0.72) / W, dy = (y - H * 0.5) / H;
  const glow = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) * 2.2) * 0.35;
  return [0, 1, 2].map((c) => Math.min(255, lerp(plum[c], teal[c], t) + glow * 120));
});
const ogMark = resize(light, 470, 470);
composite(og, ogMark, Math.round(W / 2 - 235), Math.round(H / 2 - 235));
write(og, path.join(ROOT, "public", "og.png"));
