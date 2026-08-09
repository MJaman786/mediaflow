import { useMemo } from 'react'
import { useMediaClient } from 'media-react'
import { useMediaGrid, useMediaLightbox } from 'media-ui-react'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { useDiscoverFeeds } from '../hooks/useMediaFeeds'
import { videoToItem } from '../media'
import { MediaGrid } from '../components/MediaGrid'
import { Lightbox } from '../components/Lightbox'

export function VideosPage({ searchValue }: { searchValue: string }) {
  const client = useMediaClient()
  const debouncedSearch = useDebouncedValue(searchValue, 300)
  const feeds = useDiscoverFeeds(debouncedSearch)

  const videoItems = useMemo(
    () => feeds.videos.data?.pages.flatMap((page) => page.results.map(videoToItem)) ?? [],
    [feeds.videos.data],
  )

  const lightbox = useMediaLightbox({
    items: videoItems,
  })

  const grid = useMediaGrid({
    items: videoItems,
    hasMore: Boolean(feeds.videos.hasNextPage),
    isLoading: feeds.videos.isFetchingNextPage,
    onLoadMore: () => void feeds.videos.fetchNextPage(),
    onSelect: (_, index) => lightbox.openAt(index),
    onView: (item) => client.trackView(item),
  })

  const currentItem = videoItems[lightbox.activeIndex] ?? null

  return (
    <section className="page-stack">
      <div className="section-card section-card--hero">
        <div className="section-card__header">
          <div>
            <span className="lightbox-kicker">Video search</span>
            <h2>{debouncedSearch ? `Video results for "${debouncedSearch}"` : 'Popular Pexels videos'}</h2>
          </div>
          <p className="section-card__note">This page focuses on load-more video discovery and a detail lightbox with playback support.</p>
        </div>
      </div>

      <MediaGrid
        items={grid.items}
        hasMore={Boolean(feeds.videos.hasNextPage)}
        isLoading={feeds.videos.isFetchingNextPage}
        onLoadMore={() => void feeds.videos.fetchNextPage()}
        getItemProps={grid.getItemProps}
        sentinelProps={grid.getSentinelProps()}
      />

      <Lightbox
        isOpen={lightbox.isOpen}
        item={currentItem}
        activeIndex={lightbox.activeIndex}
        totalCount={videoItems.length}
        onClose={lightbox.close}
        onNext={lightbox.goToNext}
        onPrevious={lightbox.goToPrevious}
        onDownload={(item) => client.trackDownload(item)}
      />
    </section>
  )
}
