// Squish game offline helper. Made by tools/build.mjs. Same-site files only.
const CACHE = 'squish-0a5248fc9a0e';
const EARLY = ["./","./LICENSE.txt","./THIRD_PARTY_NOTICES.md","./assets/backgrounds/README.md","./assets/backgrounds/manifest.json","./assets/buddy/manifest.json","./assets/characters/biscuit.png","./assets/characters/bix.png","./assets/characters/fizz.png","./assets/characters/gloop.png","./assets/characters/manifest.json","./assets/characters/nutmeg.png","./assets/characters/paddle.png","./assets/characters/ribbon.png","./assets/characters/velvet.png","./assets/fonts/OFL.txt","./assets/fonts/fredoka-latin.woff2","./assets/icons/apple-touch-icon.png","./assets/icons/icon-192.png","./assets/icons/icon-512.png","./assets/icons/icon-maskable-512.png","./assets/samples/draw-template.png","./assets/samples/lilac-droplet.png","./assets/samples/maps/draw-template-mask.png","./assets/samples/maps/draw-template-softness.png","./assets/samples/maps/lilac-droplet-mask.png","./assets/samples/maps/lilac-droplet-softness.png","./assets/samples/maps/mint-pebble-mask.png","./assets/samples/maps/mint-pebble-softness.png","./assets/samples/maps/peach-dumple-mask.png","./assets/samples/maps/peach-dumple-softness.png","./assets/samples/mint-pebble.png","./assets/samples/peach-dumple.png","./assets/squishies/.gitkeep","./assets/squishies/avokit.png","./assets/squishies/bagelbeaver.png","./assets/squishies/beanpaw.png","./assets/squishies/bobaturtle.png","./assets/squishies/brijo.png","./assets/squishies/browniebear.png","./assets/squishies/bubblehog.png","./assets/squishies/bufflo.png","./assets/squishies/bunbun.png","./assets/squishies/burgie.png","./assets/squishies/butterbun.png","./assets/squishies/cheddarchum.png","./assets/squishies/cookiecroc.png","./assets/squishies/crackleyeti.png","./assets/squishies/croissantcat.png","./assets/squishies/cubelet.png","./assets/squishies/dandylamb.png","./assets/squishies/dangopup.png","./assets/squishies/darumew.png","./assets/squishies/dreambaku.png","./assets/squishies/eggtartchick.png","./assets/squishies/fatherchristmas.png","./assets/squishies/fizzlefin.png","./assets/squishies/floralotl.png","./assets/squishies/fudgemoo.png","./assets/squishies/gingernub.png","./assets/squishies/glazeyotter.png","./assets/squishies/glowjellyghost.png","./assets/squishies/goldenhoneybear.png","./assets/squishies/gomabat.png","./assets/squishies/greendumpling.png","./assets/squishies/gumdropsnail.png","./assets/squishies/gummycub.png","./assets/squishies/hippopud.png","./assets/squishies/honeycombhamster.png","./assets/squishies/jammyocto.png","./assets/squishies/kongbun.png","./assets/squishies/krakelet.png","./assets/squishies/kurikin.png","./assets/squishies/lattepup.png","./assets/squishies/lazysunnysloth.png","./assets/squishies/loafbara.png","./assets/squishies/lolo.png","./assets/squishies/manifest.json","./assets/squishies/melonpup.png","./assets/squishies/melonseal.png","./assets/squishies/moonhop.png","./assets/squishies/moonjelly.png","./assets/squishies/nekoyaki.png","./assets/squishies/patches.png","./assets/squishies/pearkoala.png","./assets/squishies/pebblefrog.png","./assets/squishies/peeky.png","./assets/squishies/pepperpaw.png","./assets/squishies/pip.png","./assets/squishies/prismphoenix.png","./assets/squishies/puddleduckling.png","./assets/squishies/puffchick.png","./assets/squishies/rhinobun.png","./assets/squishies/riceballowl.png","./assets/squishies/roary.png","./assets/squishies/sleepycloud.png","./assets/squishies/slicey.png","./assets/squishies/sprout.png","./assets/squishies/stackcakepanda.png","./assets/squishies/starbloop.png","./assets/squishies/starrywhale.png","./assets/squishies/steamykit.png","./assets/squishies/strawbee.png","./assets/squishies/sugarplumunicorn.png","./assets/squishies/swirlrolldragon.png","./assets/squishies/tacorex.png","./assets/squishies/taffyfox.png","./assets/squishies/tallie.png","./assets/squishies/tanumoon.png","./assets/squishies/toastypup.png","./assets/squishies/trumpet.png","./assets/squishies/wigglebean.png","./assets/squishies/yuzupom.png","./assets/squishies/ziggy.png","./favicon.svg","./game.js","./index.html","./manifest.webmanifest","./privacy.html","./style.css","./vendor/ARCANE-HANDS-LICENSE.txt","./vendor/MEDIAPIPE-LICENSE.txt","./vendor/THREE-LICENSE.txt"];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(EARLY)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith('squish-') && key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (request.mode === 'navigate') {
      // The page itself: the newest copy when online, the saved one when not.
      try { const fresh = await fetch(request); if (fresh.ok) cache.put('./', fresh.clone()); return fresh; }
      catch { return (await cache.match('./')) || Response.error(); }
    }
    // Everything else: the newest copy when online (so an update always shows), the saved one when offline.
    try {
      const fresh = await fetch(request, { cache: 'no-cache' });
      if (fresh.ok && fresh.status === 200) cache.put(request, fresh.clone());   // the hand runtime is saved the first time the camera is used
      return fresh;
    } catch {
      return (await cache.match(request, { ignoreSearch: true })) || Response.error();
    }
  })());
});
