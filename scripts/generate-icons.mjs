// Draws the home-screen icons into public/icons/.
//
// Run it by hand after changing the artwork below; the PNGs are committed, so
// a build never depends on this script or on sharp being installable in CI:
//
//   node scripts/generate-icons.mjs
//
// The mark is a generated list: three bars of different lengths, the top one
// short and offset. Deliberately not a letter — at 48px on a home screen a
// monogram is unreadable and indistinguishable from every other app whose
// icon is a letter in a square. The palette is the app's own monochrome,
// #171717 on #ededed, so the icon does not announce a colour the app
// never uses.
import { writeFileSync, mkdirSync } from "node:fs";
import sharp from "sharp";

const BACKGROUND = "#171717";
const MARK = "#ededed";

/**
 * @param inset how much of the edge to leave empty, as a fraction. A maskable
 * icon is cropped to whatever shape the launcher likes — a circle, a squircle
 * — so its mark has to sit well inside the safe zone, while a plain icon can
 * use more of the square.
 * @param rounded false for maskable: the launcher supplies the shape, and a
 * rounded square inside a circle shows as a gap.
 */
function svg({ inset, rounded }) {
  const size = 512;
  const pad = size * inset;
  const width = size - pad * 2;

  // Three bars, their heights and gaps a fixed share of the drawing area.
  const barHeight = width * 0.16;
  const gap = width * 0.12;
  const top = (size - (barHeight * 3 + gap * 2)) / 2;
  const bars = [
    { x: pad + width * 0.18, w: width * 0.46 },
    { x: pad, w: width },
    { x: pad, w: width * 0.72 },
  ]
    .map(
      ({ x, w }, i) =>
        `<rect x="${x}" y="${top + i * (barHeight + gap)}" width="${w}" ` +
        `height="${barHeight}" rx="${barHeight / 2}" fill="${MARK}"/>`
    )
    .join("");

  const background = rounded
    ? `<rect width="${size}" height="${size}" rx="${size * 0.22}" fill="${BACKGROUND}"/>`
    : `<rect width="${size}" height="${size}" fill="${BACKGROUND}"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${background}${bars}</svg>`;
}

const icons = [
  { file: "icon-192.png", size: 192, inset: 0.22, rounded: true },
  { file: "icon-512.png", size: 512, inset: 0.22, rounded: true },
  { file: "icon-maskable-512.png", size: 512, inset: 0.3, rounded: false },
];

mkdirSync("public/icons", { recursive: true });

for (const { file, size, inset, rounded } of icons) {
  const png = await sharp(Buffer.from(svg({ inset, rounded })))
    .resize(size, size)
    .png()
    .toBuffer();
  writeFileSync(`public/icons/${file}`, png);
  console.log(`${file}  ${png.length} bytes`);
}
