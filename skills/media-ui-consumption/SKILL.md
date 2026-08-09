# Media UI Consumption

## When to use
Use this skill when composing UI with `media-ui-react` or `media-ui-native`.

## Contract
- These packages are headless.
- They expose hooks and prop-getters only.
- They do not fetch media or know about Pexels.
- Styling belongs to the consuming app.

## Core hooks
- `useMediaGrid`
- `useMediaLightbox`
- `useMediaReelSwiper`

## Rules
- Use the hook-provided bindings on your own semantic elements.
- Treat `onSelect` as "open this item".
- Treat `onView` as analytics/activity only.
- Keep keyboard and focus behavior in the consumer markup.
- Do not import `media-core` or `media-react` here.

## Example
```tsx
const grid = useMediaGrid({
  items,
  hasMore,
  onLoadMore,
  onSelect: (_, index) => openLightbox(index),
  onView: (item) => client.trackView(item),
})

return (
  <button {...grid.getItemProps(item, index)}>
    <img src={item.poster} alt={item.title} />
  </button>
)
```

## Good prompts for an AI assistant
- "Compose a grid using the headless prop getters and keep all styles local."
- "Add a modal lightbox with Escape/arrow-key behavior using the hook API."
- "Build a vertical reel feed with active-item detection but no baked-in CSS."
