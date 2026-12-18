import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve("public/fonts");
fs.mkdirSync(OUT_DIR, { recursive: true });

const CSS_URLS = [
  {
    family: "Space Grotesk",
    slug: "space-grotesk",
    url: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap",
  },
  {
    family: "Plus Jakarta Sans",
    slug: "plus-jakarta-sans",
    url: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
  },
  {
    family: "JetBrains Mono",
    slug: "jetbrains-mono",
    url: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap",
  },
];

// Modern Chrome UA returns clean variable woff2 slices (latin + latin-ext)
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const fontFaceBlocks = [];

for (const item of CSS_URLS) {
  const res = await fetch(item.url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`Failed to fetch ${item.url}: ${res.status}`);
  const css = await res.text();

  // Extract /* latin */ and /* latin-ext */ @font-face blocks only
  const regex = /\/\*\s*(latin(?:-ext)?)\s*\*\/\s*@font-face\s*\{([^}]+)\}/g;
  const seenFiles = new Set();
  let match;
  while ((match = regex.exec(css)) !== null) {
    const subset = match[1];
    const body = match[2];
    const urlMatch = body.match(/url\((https:\/\/[^)]+\.woff2)\)/);
    const weightMatch = body.match(/font-weight:\s*([^;]+);/);
    const rangeMatch = body.match(/unicode-range:\s*([^;]+);/);
    if (!urlMatch || !weightMatch || !rangeMatch) continue;

    const remoteUrl = urlMatch[1];
    const fileName = `${item.slug}-${subset}.woff2`;
    const localPath = path.join(OUT_DIR, fileName);

    if (!seenFiles.has(fileName)) {
      const fRes = await fetch(remoteUrl);
      if (!fRes.ok) throw new Error(`Failed to download ${remoteUrl}`);
      const buf = Buffer.from(await fRes.arrayBuffer());
      fs.writeFileSync(localPath, buf);
      seenFiles.add(fileName);
      console.log(`Saved ${fileName} (${(buf.length / 1024).toFixed(1)} KB)`);
    }

    fontFaceBlocks.push(`/* ${item.family} — ${subset} */
@font-face {
  font-family: "${item.family}";
  font-style: normal;
  font-weight: ${weightMatch[1].trim()};
  font-display: swap;
  src: url("/fonts/${fileName}") format("woff2");
  unicode-range: ${rangeMatch[1].trim()};
}`);
  }
}

const cssOut = path.resolve("src/app/fonts.css");
fs.writeFileSync(cssOut, fontFaceBlocks.join("\n\n") + "\n", "utf8");
console.log(`Wrote ${cssOut} (${fontFaceBlocks.length} @font-face rules)`);
