# Media Atlas

Headless media SDK ecosystem for the Pexels API.

## What ships
- `media-core`: framework-agnostic Pexels client, cache, and event emitter
- `media-react`: thin React wrapper around the core client
- `media-native`: React Native wrapper with the same contract
- `media-ui-react`: headless Grid, Lightbox, and Reel Swiper hooks
- `media-ui-native`: native-flavored counterpart with the same API shape
- Web app: search, grid browsing, lightbox preview, and vertical reels
- Skills: AI-assistant guidance for wiring data and consuming the UI layer

## Architecture
- App code imports `media-react` and `media-ui-react`
- Wrappers import `media-core`
- UI packages stay headless and never import the core or the wrappers

## Setup
1. Put your Pexels API key in `.env`:

```bash
VITE_PEXELS_API_KEY=your_key_here
```

2. Install dependencies:

```bash
npm install
```

3. Run the app:

```bash
npm run dev
```

## Scripts
- `npm run dev` - start Vite
- `npm run build` - type-check and build production assets
- `npm run lint` - run ESLint
- `npm run typecheck` - run TypeScript only

## Docs
- SDK notes: [docs/sdk.md](docs/sdk.md)
- Component notes: [docs/components.md](docs/components.md)
- Data-wiring skill: [skills/media-data-wiring/SKILL.md](skills/media-data-wiring/SKILL.md)
- UI-consumption skill: [skills/media-ui-consumption/SKILL.md](skills/media-ui-consumption/SKILL.md)

## AI-assisted vs hand-written
- AI-assisted: initial package scaffolding, core client/wrapper/headless-hook structure, and the first UI composition pass.
- Hand-written: final visual direction, route composition, event-tracking behavior, documentation framing, and the lint/build cleanup.

## Verification
- `npm run build`
- `npm run lint`

## Notes
- `media-native` and `media-ui-native` are source packages intended for React Native consumption.
- The web app is the only place that composes the data wrapper with the UI library.
