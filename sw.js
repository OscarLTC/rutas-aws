// Network first, so updates arrive at once; the cache answers when offline or slow.
const CACHE = 'aws-routes-v8';
const FILES = [
  './index.html', './styles.css', './manifest.webmanifest',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png',
  './src/app.mjs', './src/review.mjs', './src/route.mjs', './src/icons.mjs', './src/map.mjs', './src/scenes.mjs', './src/store.mjs', './src/backup.mjs',
  './src/content/modules.mjs', './src/content/course.mjs',
  './src/content/vpc/flows.mjs', './src/content/vpc/stations.mjs', './src/content/vpc/challenges.mjs', './src/content/vpc/comparisons.mjs', './src/content/vpc/questions.mjs', './src/content/vpc/terms.mjs', './src/content/vpc/scenes.mjs',
  './src/content/iam/flows.mjs', './src/content/iam/stations.mjs', './src/content/iam/challenges.mjs', './src/content/iam/comparisons.mjs', './src/content/iam/questions.mjs', './src/content/iam/terms.mjs', './src/content/iam/scenes.mjs',
  './src/content/resilience/flows.mjs', './src/content/resilience/stations.mjs', './src/content/resilience/challenges.mjs', './src/content/resilience/comparisons.mjs', './src/content/resilience/questions.mjs', './src/content/resilience/terms.mjs', './src/content/resilience/scenes.mjs',
  './src/content/data/flows.mjs', './src/content/data/stations.mjs', './src/content/data/challenges.mjs', './src/content/data/comparisons.mjs', './src/content/data/questions.mjs', './src/content/data/terms.mjs', './src/content/data/scenes.mjs',
  './src/content/serverless/flows.mjs', './src/content/serverless/stations.mjs', './src/content/serverless/challenges.mjs', './src/content/serverless/comparisons.mjs', './src/content/serverless/questions.mjs', './src/content/serverless/terms.mjs', './src/content/serverless/scenes.mjs',
  './src/content/movement/flows.mjs', './src/content/movement/stations.mjs', './src/content/movement/challenges.mjs', './src/content/movement/comparisons.mjs', './src/content/movement/questions.mjs', './src/content/movement/terms.mjs', './src/content/movement/scenes.mjs',
  './src/content/operations/flows.mjs', './src/content/operations/stations.mjs', './src/content/operations/challenges.mjs', './src/content/operations/comparisons.mjs', './src/content/operations/questions.mjs', './src/content/operations/terms.mjs', './src/content/operations/scenes.mjs',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('aws-routes-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  const key = request.mode === 'navigate' ? './index.html' : request;
  const network = fetch(request).then(async (response) => {
    if (response.ok) await (await caches.open(CACHE)).put(key, response.clone());
    return response;
  });
  const cached = () => caches.match(key);
  const slow = new Promise((resolve) => setTimeout(resolve, 2500)).then(cached).then((hit) => hit ?? network);
  event.respondWith(Promise.race([network, slow]).catch(async () => (await cached()) ?? Response.error()));
  event.waitUntil(network.catch(() => {}));
});
