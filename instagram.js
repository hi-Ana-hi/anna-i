// Instagram-forhåndsvisning på forsiden, via Behold (behold.so).
// Behold henter de siste innleggene fra Instagram og gir dem som en JSON-«feed».
// Serveren henter feeden og bildene noen få ganger i døgnet og husker dem (som å kjøpe
// avisen om morgenen i stedet for å ringe redaksjonen hver gang noen spør).
// Det gir to fordeler:
//   1. Vi holder oss godt under gratisplanens grense på visninger.
//   2. Personvern: de besøkende henter bildene fra anna-i.no, ikke fra Behold eller Instagram,
//      så IP-adressen deres sendes ikke videre til noen tredjepart.
// Feed-ID-en er ikke hemmelig. Den kan overstyres med BEHOLD_FEED_ID på Render.
const FEED_ID = process.env.BEHOLD_FEED_ID || 'UTWPeRxP2Qb0TkCBFOOb';
const REFRESH_MS = 6 * 60 * 60 * 1000; // hver 6. time

let posts = [];          // det siden trenger (lenke, størrelse, alt-tekst …)
let images = [];         // selve bildene: { type, data }

async function refresh() {
  if (!FEED_ID) return;
  try {
    const res = await fetch(`https://feeds.behold.so/${FEED_ID}`);
    if (!res.ok) throw new Error(`Behold svarte ${res.status}`);
    const data = await res.json();
    const items = (data.posts || []).slice(0, 6);

    const nextPosts = [];
    const nextImages = [];
    for (const p of items) {
      const size = (p.sizes && (p.sizes.medium || p.sizes.small)) || {};
      const src = size.mediaUrl || p.thumbnailUrl;
      if (!src || !p.permalink) continue;
      const img = await fetch(src);
      if (!img.ok) continue;
      const i = nextImages.length;
      nextImages.push({ type: img.headers.get('content-type') || 'image/webp', data: Buffer.from(await img.arrayBuffer()) });
      nextPosts.push({
        href: p.permalink,
        src: `/ig/${i}?v=${encodeURIComponent(p.id)}`, // ?v= gir ny adresse når innlegget byttes
        w: size.width || 700,
        h: size.height || 700,
        alt: p.altText || (p.prunedCaption || '').slice(0, 120),
        video: p.mediaType === 'VIDEO',
      });
    }
    posts = nextPosts;
    images = nextImages;
  } catch (err) {
    console.error('Instagram-feed:', err.message); // beholder forrige versjon
  }
}

refresh();
setInterval(refresh, REFRESH_MS).unref();

// Leverer bildene fra vår egen server: /ig/0, /ig/1 …
function imageRoute(req, res) {
  const img = images[Number(req.params.n)];
  if (!img) return res.sendStatus(404);
  res.set('Content-Type', img.type);
  res.set('Cache-Control', 'public, max-age=21600'); // 6 timer
  res.send(img.data);
}

module.exports = { getPosts: () => posts, imageRoute };
