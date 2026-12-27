# AWS Routes

**[Live app →](https://rutas-aws.vercel.app)**

A small PWA for studying AWS networking, security, high availability, storage and costs, serverless and containers, data movement and migrations, and operations (Solutions Architect Associate). The interface is in Spanish and key terms stay in English. No framework, no build step, no dependencies.

![Home screens of four of the seven modules: networking, high availability, serverless and data movement](docs/modules.webp)

## How it teaches

![An animated flow, the same kind of map showing a failure, a solved challenge and a visual comparison](docs/learning.webp)

- **Flows:** follow a request step by step on an animated map, then see what breaks it.
- **Challenges:** complete an architecture with the right service.
- **Comparisons:** two similar services side by side, each with its own animation.
- **Review:** 5-minute sessions with spaced repetition.
- **My course:** pick the section you are on in the video course and see what to study before and after its lectures.

The questions are original, not official AWS exam questions.

## Development

```bash
npm run dev      # http://localhost:4173
npm run dev:lan  # also reachable from a phone on the same Wi-Fi
npm test
```

Every push to `main` runs the tests on Vercel and is deployed only if they pass. The build command in `vercel.json` copies the app to `dist`; a new top-level file or folder must be added there. Installing the app on a phone and using it offline needs HTTPS, so use the live URL for that.

## Structure

- `src/content/<module>/`: the learning content of each module: maps and flows, stations, challenges, comparisons, questions, terms and scenes.
- `src/content/modules.mjs`: the list of modules. A new one also needs a home picture in `src/scenes.mjs`.
- `src/content/course.mjs`: the order of the video course, and which items go before and after each section.
- `src/app.mjs`: views and router.
- `src/review.mjs`: spaced repetition (Leitner boxes: 1, 3, 7, 16 and 35 days).
- `src/map.mjs` and `src/route.mjs`: the network map, the packet animation and its geometry.
- `src/scenes.mjs` and `src/icons.mjs`: looping illustrations and icons.
- `sw.js`: offline cache. New files must be added to `FILES`; a test checks this.

Progress is stored in the browser's `localStorage`, so it does not sync between devices. The home page can export it to a file and import it elsewhere; importing merges both (`src/backup.mjs`).
