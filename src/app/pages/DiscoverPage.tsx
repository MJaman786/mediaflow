import { useMemo } from 'react'
import { useMediaActivity, useMediaClient } from 'media-react'
import { useMediaGrid, useMediaLightbox, useMediaReelSwiper } from 'media-ui-react'
import { useDiscoverFeeds } from '../hooks/useMediaFeeds'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { photoToItem, videoToItem } from '../media'
import { MediaGrid } from '../components/MediaGrid'
import { Lightbox } from '../components/Lightbox'
import { ReelSwiper } from '../components/ReelSwiper'
import { StatePill } from '../components/StatePill'

export function DiscoverPage({ searchValue }: { searchValue: string }) {
  const client = useMediaClient()
  const debouncedSearch = useDebouncedValue(searchValue, 300)
  const feeds = useDiscoverFeeds(debouncedSearch)
  const activity = useMediaActivity()

  const photoItems = useMemo(
    () => feeds.photos.data?.pages.flatMap((page) => page.results.map(photoToItem)) ?? [],
    [feeds.photos.data],
  )
  const videoItems = useMemo(
    () => feeds.videos.data?.pages.flatMap((page) => page.results.map(videoToItem)) ?? [],
    [feeds.videos.data],
  )

  const allItems = photoItems
  const lightbox = useMediaLightbox({
    items: allItems,
  })

  const grid = useMediaGrid({
    items: allItems,
    hasMore: Boolean(feeds.photos.hasNextPage),
    isLoading: feeds.photos.isFetchingNextPage,
    onLoadMore: () => void feeds.photos.fetchNextPage(),
    onSelect: (_, index) => {
      lightbox.openAt(index)
    },
    onView: (item) => {
      client.trackView(item)
    },
  })

  const reel = useMediaReelSwiper({
    items: videoItems,
    onActiveChange: (item) => client.trackView(item),
  })

  const lightboxState = allItems[lightbox.activeIndex] ?? null

  return (
    <div className="page-stack">
      <section className="section-card section-card--hero">
        <div className="section-card__header">
          <div>
            <span className="lightbox-kicker">Curated discovery</span>
            <h2>{debouncedSearch ? `Results for "${debouncedSearch}"` : 'Fresh visuals, ready to browse'}</h2>
          </div>
          <div className="section-card__stats">
            <StatePill label="Photos" value={photoItems.length} />
            <StatePill label="Videos" value={videoItems.length} />
            <StatePill label="Viewed" value={activity.viewed} />
          </div>
        </div>

        <div className="hero-copy__subgrid">
          <p>
            Search the Pexels library through the headless SDK, track media events, and keep the UI layer completely decoupled
            from the data layer.
          </p>
          <p>
            The grid below supports load-more, keyboard activation, and a modal lightbox. Video results are mirrored into a
            reels-style swiper farther down the page.
          </p>
        </div>
      </section>

      <section className="section-card">
        <div className="section-card__header section-card__header--compact">
          <div>
            <span className="lightbox-kicker">Photo grid</span>
            <h2>Infinite browse</h2>
          </div>
          <p className="section-card__note">Scroll or tap load more. Each open interaction emits a `view` event through media-core.</p>
        </div>

        {feeds.photos.isError ? (
          <div className="empty-state">Photo search failed. Check your API key and try a simpler query.</div>
        ) : null}

        <MediaGrid
          items={grid.items}
          hasMore={Boolean(feeds.photos.hasNextPage)}
          isLoading={feeds.photos.isFetchingNextPage}
          onLoadMore={() => void feeds.photos.fetchNextPage()}
          getItemProps={grid.getItemProps}
          sentinelProps={grid.getSentinelProps()}
        />
      </section>

      <section className="section-card">
        <div className="section-card__header section-card__header--compact">
          <div>
            <span className="lightbox-kicker">Video reels</span>
            <h2>Vertical previews</h2>
          </div>
          <p className="section-card__note">The reel swiper stays intentionally unstyled so the consuming app can decide the visual treatment.</p>
        </div>

        <ReelSwiper items={videoItems} activeIndex={reel.activeIndex} getItemProps={reel.getItemProps} />
      </section>

      <Lightbox
        isOpen={lightbox.isOpen}
        item={lightboxState}
        activeIndex={lightbox.activeIndex}
        totalCount={allItems.length}
        onClose={() => {
          lightbox.close()
        }}
        onNext={lightbox.goToNext}
        onPrevious={lightbox.goToPrevious}
        onDownload={(item) => {
          client.trackDownload(item)
          const anchor = document.createElement('a')
          anchor.href = item.kind === 'video' ? item.video?.video_files?.[0]?.link ?? item.poster : item.poster
          anchor.download = `${item.kind}-${item.id}`
          anchor.target = '_blank'
          anchor.rel = 'noreferrer'
          anchor.click()
        }}
      />
    </div>
  )
}
