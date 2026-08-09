# media-ui-react

`media-ui-react` provides headless building blocks for media browsing.

## Hooks
- `useMediaGrid`
- `useMediaLightbox`
- `useMediaReelSwiper`

## Contract
- No styles are shipped.
- No data fetching is shipped.
- No Pexels or SDK coupling exists.
- The app must supply semantics, spacing, colors, and motion.

## Typical usage
1. Fetch media through `media-react`.
2. Convert SDK objects into app-level items.
3. Pass items into the hook.
4. Spread the prop-getters onto your own markup.

## Example
```tsx
const lightbox = useMediaLightbox({ items })

return (
  <div {...lightbox.getPanelProps()}>
    {lightbox.activeItem?.title}
  </div>
)
```

## Notes
- The grid hook supports keyboard activation and load-more behavior.
- The lightbox hook handles Escape and arrow-key navigation.
- The reel hook tracks the active item while scrolling.
