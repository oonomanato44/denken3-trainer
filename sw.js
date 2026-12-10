const CACHE_VERSION = "v7";
const CACHE_NAME = `denken3-trainer-${CACHE_VERSION}`;

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/style.css",
  "./js/app.js",
  "./js/srs.js",
  "./js/data/riron.js",
  "./js/data/denryoku.js",
  "./js/data/kikai.js",
  "./js/data/houki.js",
  "./js/data/kakomon.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // 同一オリジンのGETはネットワーク優先。問題データを更新したときに反映されるようにするため、
  // キャッシュはオフライン時のフォールバックとしてのみ使う。
  // event.requestをそのままfetchに渡すと、ナビゲーションリクエスト(mode:"navigate")で
  // cacheオプション指定が例外になるブラウザがあるため、URL文字列で渡してno-storeを指定する。
  event.respondWith(
    fetch(event.request.url, { cache: "no-store" })
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
