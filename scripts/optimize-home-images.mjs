import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve('public/assets/images');
const out = path.join(root, 'optimized');
const files = [
  ['pomerania-collage.webp', [640, 960, 1280]],
  ['dog-brown-rug.webp', [480, 768, 1200]],
  ['dog-brown-gravel.webp', [480, 768, 1200]],
  ['dog-black-blanket.webp', [480, 768, 1200]],
  ['pomerania-running.webp', [480, 768, 1200]],
  ['story-kennel.webp', [480, 768, 1200]],
  ['story-garden.webp', [480, 768, 1200]],
  ['breed-gravel.webp', [480, 768, 1200]],
  ['breed-chestnut.webp', [320, 480, 768]],
  ['breed-running.webp', [320, 480, 768]],
  ['footer-logo.png', [480, 768]],
];

await fs.mkdir(out, { recursive: true });
const manifest = {};
for (const [file, widths] of files) {
  const source = path.join(root, file);
  const base = file.replace(/\.[^.]+$/, '');
  const meta = await sharp(source).metadata();
  manifest[`/assets/images/${file}`] = { width: meta.width, height: meta.height };
  for (const width of widths) {
    const actual = Math.min(width, meta.width);
    const suffix = `${actual}w`;
    const avifQuality = file === 'pomerania-collage.webp' ? 78 : 70;
    await sharp(source).resize({ width: actual, withoutEnlargement: true })
      .webp({ quality: 84, effort: 6, smartSubsample: true })
      .toFile(path.join(out, `${base}-${suffix}.webp`));
    await sharp(source).resize({ width: actual, withoutEnlargement: true })
      .avif({ quality: avifQuality, effort: 7, chromaSubsampling: '4:4:4' })
      .toFile(path.join(out, `${base}-${suffix}.avif`));
  }
}
await fs.writeFile(path.join(out, 'manifest.json'), JSON.stringify(manifest, null, 2));
