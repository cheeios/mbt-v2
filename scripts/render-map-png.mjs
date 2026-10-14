// Rasterises public/metro-manila-brt-map-mbt.svg into the PNGs that search engines and social
// previews use. The /map viewer itself still renders the SVG; these exist because
// Google Images only indexes images it finds as real <img>/sitemap URLs, and
// OG/Twitter cards need a raster image.
//
// Re-run after every map SVG update:  npm run map:png
//
// sharp ships with Next.js (it powers next/image), so no extra dependency is needed.
import sharp from 'sharp';

const SRC = 'public/metro-manila-brt-map-mbt.svg';

// IPTC photo metadata (as XMP). Google Images shows Creator / Credit Line / Copyright
// and links "Licence details" to the web statement — so copies of this PNG carry the
// attribution back to mbt.ph. (Social platforms like Threads strip it on upload.)
const XMP = `<?xpacket begin="\uFEFF" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/">
 <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
  <rdf:Description rdf:about=""
    xmlns:dc="http://purl.org/dc/elements/1.1/"
    xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/"
    xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/"
    xmlns:plus="http://ns.useplus.org/ldf/xmp/1.0/">
   <dc:title><rdf:Alt><rdf:li xml:lang="x-default">MBT Transit Map — Metro Manila BRT Network</rdf:li></rdf:Alt></dc:title>
   <dc:description><rdf:Alt><rdf:li xml:lang="x-default">Proposed Manila Busway Transit (MBT) bus rapid transit network for Metro Manila. https://mbt.ph/map</rdf:li></rdf:Alt></dc:description>
   <dc:creator><rdf:Seq><rdf:li>Carlo Corcuera</rdf:li></rdf:Seq></dc:creator>
   <dc:rights><rdf:Alt><rdf:li xml:lang="x-default">© Carlo Corcuera / Manila Busway Transit (mbt.ph)</rdf:li></rdf:Alt></dc:rights>
   <photoshop:Credit>Carlo Corcuera / Manila Busway Transit — mbt.ph</photoshop:Credit>
   <xmpRights:WebStatement>https://mbt.ph/map</xmpRights:WebStatement>
   <plus:Licensor><rdf:Seq><rdf:li rdf:parseType="Resource"><plus:LicensorURL>https://mbt.ph/map</plus:LicensorURL></rdf:li></rdf:Seq></plus:Licensor>
  </rdf:Description>
 </rdf:RDF>
</x:xmpmeta>
<?xpacket end="w"?>`;

// Full map, high enough resolution to read station names when opened from Google Images
const full = await sharp(SRC, { density: 288 })
  .resize(2400)
  .flatten({ background: '#ffffff' })
  .png({ compressionLevel: 9, palette: true })
  .withXmp(XMP)
  .toFile('public/metro-manila-brt-map-mbt.png');
console.log(`public/metro-manila-brt-map-mbt.png  ${full.width}×${full.height}  ${(full.size / 1024).toFixed(0)} KB`);

// 1200×630 social card — the map is nearly square, so letterbox it rather than crop
const og = await sharp(SRC, { density: 144 })
  .resize(1200, 630, { fit: 'contain', background: '#ffffff' })
  .flatten({ background: '#ffffff' })
  .png({ compressionLevel: 9, palette: true })
  .withXmp(XMP)
  .toFile('public/Transit_Map-og.png');
console.log(`public/Transit_Map-og.png  ${og.width}×${og.height}  ${(og.size / 1024).toFixed(0)} KB`);
