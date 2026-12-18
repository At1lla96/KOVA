import path from "node:path";
import fs from "node:fs";
import sharp from "sharp";

const SRC_DIR =
  "C:\\Users\\Bogdan Ogrin\\.gemini\\antigravity\\brain\\955a636c-c394-4de0-b7d1-bc354bb7b410";
const OUT_DIR = path.resolve("public/images");

fs.mkdirSync(path.join(OUT_DIR, "products"), { recursive: true });
fs.mkdirSync(path.join(OUT_DIR, "editorial"), { recursive: true });

const MAP = [
  ["custom_65_mechanical_keyboard_1797619763344.jpg", "products/kova-65-obsidian.webp", 1200],
  ["minimalist_65_mechanical_keyboard_1797619764474.jpg", "products/kova-65-silver.webp", 1200],
  ["burnt_copper_65_keyboard_1797619765090.jpg", "products/kova-65-copper.webp", 1200],
  ["custom_75_mechanical_keyboard_1797619762389.jpg", "products/kova-75-pro.webp", 1200],
  ["minimalist_wireless_numpad_1797619773696.jpg", "products/kova-num.webp", 1200],
  ["cnc_rotary_controller_dial_1797619768096.jpg", "products/kova-dial.webp", 1200],
  ["custom_mechanical_switches_grid_1797619764862.jpg", "products/switches-linear.webp", 1200],
  ["cherry_pbt_keycaps_grid_1797619770860.jpg", "products/keycaps-mono.webp", 1200],
  ["charcoal_felt_desk_mat_1797619782681.jpg", "products/desk-mat-merino.webp", 1200],
  ["coiled_keyboard_cable_1797619792558.jpg", "products/aviator-cable.webp", 1200],
  ["architect_desk_hardware_bundle_v2_1797619810054.jpg", "products/architect-bundle.webp", 1200],
  ["industrial_design_editorial_studio_1797619787087.jpg", "editorial/cnc-craft.webp", 1600],
];

for (const [srcName, outRel, width] of MAP) {
  const srcPath = path.join(SRC_DIR, srcName);
  const outPath = path.join(OUT_DIR, outRel);
  const info = await sharp(srcPath)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(outPath);
  console.log(`${outRel}: ${info.width}x${info.height} ${(info.size / 1024).toFixed(1)} KB`);
}
