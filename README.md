# AWS Routes

**[Live app →](https://rutas-aws.vercel.app)**

A small PWA for studying AWS networking, security, high availability, storage and costs (Solutions Architect Associate). The interface is in Spanish and key terms stay in English. No framework, no build step, no dependencies.

```bash
npm run dev      # http://localhost:4173
npm run dev:lan  # also reachable from a phone on the same Wi-Fi
npm test
```

Installing it on a phone and using it offline needs HTTPS, so deploy the folder to any static host.

## Structure

- `src/content/<module>/`: the learning content of each module: maps and flows, stations, challenges, comparisons, questions, terms and scenes.
- `src/content/modules.mjs`: the list of modules. A new one also needs a home picture in `src/scenes.mjs`.
- `src/app.mjs`: views and router.
- `src/review.mjs`: spaced repetition (Leitner boxes: 1, 3, 7, 16 and 35 days).
- `src/map.mjs` and `src/route.mjs`: the network map, the packet animation and its geometry.
- `src/scenes.mjs` and `src/icons.mjs`: looping illustrations and icons.
- `sw.js`: offline cache. New files must be added to `FILES`; a test checks this.

Progress is stored in the browser's `localStorage`, so it does not sync between devices.
