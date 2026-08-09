# media-core

`media-core` is the framework-agnostic Pexels client used by every wrapper.

## Features
- Photo search
- Curated photos
- Single photo fetch
- Video search
- Popular videos
- Single video fetch
- Request caching and in-flight de-dupe
- `view` and `download` events

## Usage
```ts
import { createMediaCore } from 'media-core'

const client = createMediaCore({ apiKey: import.meta.env.VITE_PEXELS_API_KEY })

const result = await client.searchPhotos({ query: 'aurora', per_page: 24 })
client.trackView({
  id: result.results[0].id,
  kind: 'photo',
  title: result.results[0].alt ?? 'Photo',
  url: result.results[0].url,
  poster: result.results[0].src.large2x,
  sourceUrl: result.results[0].url,
  photographer: result.results[0].photographer,
  photographerUrl: result.results[0].photographer_url,
  width: result.results[0].width,
  height: result.results[0].height,
})
```

## Notes
- The API key stays inside the client.
- The default listener logs every event to the console.
- The module only depends on standard TypeScript and `fetch`.
