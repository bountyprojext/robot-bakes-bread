// Robot Bread — entry writer.
// The artwork ships beside this program as entry.png; the bounty gate
// wants that exact image at /output/entry.png, so this copies it over.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourceImage = join(here, "entry.png");
const outputDir = "/output";
const destinationImage = join(outputDir, "entry.png");

if (!existsSync(sourceImage)) {
  throw new Error(`entry.png not found next to main.ts (looked in ${here})`);
}

// Fail loudly rather than submit a broken gate file: the image must be a
// real PNG, exactly 1024x1024 (width/height live in the IHDR chunk), and
// no larger than 1 MiB.
const bytes = readFileSync(sourceImage);
const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const looksLikePng = pngSignature.every((byte, i) => bytes[i] === byte);
if (!looksLikePng) {
  throw new Error("entry.png is not a PNG file");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png must be 1024x1024, got ${width}x${height}`);
}
const size = statSync(sourceImage).size;
if (size > 1_048_576) {
  throw new Error(`entry.png must be at most 1 MiB, got ${size} bytes`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourceImage, destinationImage);

console.log(`Wrote ${destinationImage} (${width}x${height}, ${size} bytes)`);
