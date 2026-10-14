// Rasterises public/Transit_Map.svg into the PNGs that search engines and social
// previews use. The /map viewer itself still renders the SVG; these exist because
// Google Images only indexes images it finds as real <img>/sitemap URLs, and
// OG/Twitter cards need a raster image.
//
// Re-run after every Transit_Map.svg update:  npm run map:png
//
// sharp ships with Next.js (it powers next/image), so no extra dependency is needed.
import sharp from 'sharp';

const SRC = 'public/Transit_Map.svg';

// Full map, high enough resolution to read station names when opened from Google Images
const full = await sharp(SRC, { density: 288 })
  .resize(2400)
  .flatten({ background: '#ffffff' })
  .png({ compressionLevel: 9, palette: true })
  .toFile('public/metro-manila-brt-map-mbt.png');
console.log(`public/metro-manila-brt-map-mbt.png  ${full.width}×${full.height}  ${(full.size / 1024).toFixed(0)} KB`);

// 1200×630 social card — the map is nearly square, so letterbox it rather than crop
const og = await sharp(SRC, { density: 144 })
  .resize(1200, 630, { fit: 'contain', background: '#ffffff' })
  .flatten({ background: '#ffffff' })
  .png({ compressionLevel: 9, palette: true })
  .toFile('public/Transit_Map-og.png');
console.log(`public/Transit_Map-og.png  ${og.width}×${og.height}  ${(og.size / 1024).toFixed(0)} KB`);
