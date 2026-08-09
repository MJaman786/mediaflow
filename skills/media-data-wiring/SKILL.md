# Media Data Wiring

## When to use
Use this skill when building features that need `media-react` for data, auth, or event access.

## What to import
- `MediaProvider`
- `useMediaClient`
- `useMediaEvents`
- `useMediaActivity`

## Rules
- Keep API calls in the app layer or wrapper layer, never in `media-ui-*`.
- Read the API key from environment once and pass it into `MediaProvider`.
- Use `trackView` for opens and active-item changes.
- Use `trackDownload` for explicit user downloads only.
- Prefer infinite queries or paged hooks for browse flows.
- Do not import `media-core` directly from app code.

## Example
```tsx
import { MediaProvider, useMediaClient } from 'media-react'

function Page() {
  const client = useMediaClient()

  async function loadPhotos() {
    return client.searchPhotos({ query: 'aurora', page: 1, per_page: 24 })
  }

  return null
}
```

## Good prompts for an AI assistant
- "Wire this route to `MediaProvider` and keep the API key in the shell."
- "Add tracking for view/download events without moving fetch logic into the UI package."
- "Create paged media queries that only depend on the wrapper client."
