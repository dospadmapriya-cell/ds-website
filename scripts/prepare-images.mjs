import { mkdir, readdir, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const sourceDir = 'public/images';
const outputDir = join(sourceDir, 'responsive');
const widths = [256, 480, 768, 1200];

// Next.js already installs Sharp on supported platforms.
const { default: sharp } = await import('sharp').catch(error => {
  if (error.code !== 'ERR_MODULE_NOT_FOUND') throw error;
  return { default: undefined };
});

if (sharp) {
  await mkdir(outputDir, { recursive: true });
  const sourceWidths = {};
  for (const name of await readdir(sourceDir)) {
    if (!name.endsWith('.webp')) continue;
    const source = join(sourceDir, name);
    const { width } = await sharp(source).metadata();
    sourceWidths[name] = width;
    const { mtimeMs } = await stat(source);
    for (const size of widths.filter(candidate => candidate < width)) {
      const destination = join(outputDir, name.replace('.webp', `-${size}.webp`));
      const previous = await stat(destination).catch(error => {
        if (error.code !== 'ENOENT') throw error;
      });
      if (!previous || previous.mtimeMs < mtimeMs) {
        await sharp(source).resize({ width: size }).webp({ quality: 80 }).toFile(destination);
      }
    }
  }
  await writeFile(join(outputDir, 'widths.json'), JSON.stringify(sourceWidths));

  // Social share images (SEO-003): 1200x630 JPG per photo, which every link-preview
  // crawler can read. lib/siteMetadata.ts uses them when they exist.
  const ogDir = join(sourceDir, 'og');
  await mkdir(ogDir, { recursive: true });
  for (const name of Object.keys(sourceWidths)) {
    const source = join(sourceDir, name);
    const destination = join(ogDir, name.replace('.webp', '.jpg'));
    const { mtimeMs } = await stat(source);
    const previous = await stat(destination).catch(error => {
      if (error.code !== 'ENOENT') throw error;
    });
    if (!previous || previous.mtimeMs < mtimeMs) {
      await sharp(source)
        .resize({ width: 1200, height: 630, fit: 'cover', position: 'attention' })
        .flatten({ background: '#ffffff' })
        .jpeg({ quality: 82, mozjpeg: true })
        .toFile(destination);
    }
  }
} else {
  console.warn('Sharp is unavailable. The site will use its original images.');
}
