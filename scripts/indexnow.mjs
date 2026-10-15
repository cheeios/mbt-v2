// Tells Bing (and the other IndexNow engines: Yandex, Seznam, Naver) that pages changed,
// so they recrawl right away instead of on their own schedule. Google doesn't use
// IndexNow — use Search Console's "Request indexing" for that.
//
// Run AFTER the deploy is live (the engines fetch the key file from mbt.ph to verify):
//   npm run indexnow                    → every URL in the live sitemap
//   npm run indexnow -- /map /discussion → just these paths
//
// The key is public by design; it lives at https://mbt.ph/<KEY>.txt.
const HOST = 'mbt.ph';
const KEY = '2deefa949deb49f2602e9a4fcb64e7c6';
const ORIGIN = `https://${HOST}`;

const paths = process.argv.slice(2);
let urlList;
if (paths.length) {
  urlList = paths.map((p) => (p.startsWith('http') ? p : `${ORIGIN}${p.startsWith('/') ? '' : '/'}${p}`));
} else {
  const xml = await (await fetch(`${ORIGIN}/sitemap.xml`)).text();
  urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

// Make sure the key file is live first — otherwise the submission is rejected (403)
const keyRes = await fetch(`${ORIGIN}/${KEY}.txt`);
if (!keyRes.ok || (await keyRes.text()).trim() !== KEY) {
  console.error(`Key file ${ORIGIN}/${KEY}.txt isn't live yet — deploy first, then rerun.`);
  process.exit(1);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList }),
});

const meaning = {
  200: 'accepted',
  202: 'accepted — key validation pending',
  400: 'bad request',
  403: 'key not valid for this host',
  422: 'URLs don’t belong to this host',
  429: 'too many requests — try again later',
};
console.log(`IndexNow: ${res.status} ${meaning[res.status] ?? res.statusText} (${urlList.length} URLs)`);
urlList.forEach((u) => console.log(`  ${u}`));
if (res.status >= 300) process.exit(1);
