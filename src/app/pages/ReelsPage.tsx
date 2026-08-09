import { useMemo } from 'react'
import { useMediaClient } from 'media-react'
import { useMediaReelSwiper } from 'media-ui-react'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { useDiscoverFeeds } from '../hooks/useMediaFeeds'
import { videoToItem } from '../media'
import { ReelSwiper } from '../components/ReelSwiper'

export function ReelsPage({ searchValue }: { searchValue: string }) {
  const client = useMediaClient()
  const debouncedSearch = useDebouncedValue(searchValue, 300)
  const feeds = useDiscoverFeeds(debouncedSearch)

  const videos = useMemo(
    () => feeds.videos.data?.pages.flatMap((page) => page.results.map(videoToItem)) ?? [],
    [feeds.videos.data],
  )

  const reel = useMediaReelSwiper({
    items: videos,
    onActiveChange: (item) => client.trackView(item),
  })

  return (
    <section className="page-stack">
      <div className="section-card section-card--hero">
        <div className="section-card__header">
          <div>
            <span className="lightbox-kicker">Reels</span>
            <h2>{debouncedSearch ? `Reels for "${debouncedSearch}"` : 'A vertical, snap-style video experience'}</h2>
          </div>
          <p className="section-card__note">This page is optimized for tall media and active-item detection as you scroll.</p>
        </div>
      </div>

      <ReelSwiper items={videos} activeIndex={reel.activeIndex} getItemProps={reel.getItemProps} />
    </section>
  )
}
