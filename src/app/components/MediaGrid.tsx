import { ArrowUpRight, Heart, Video } from 'lucide-react'
import type { MediaItem } from 'media-react'
import type { KeyboardEvent } from 'react'
import { formatCompactNumber } from '../media'

export interface MediaGridProps {
  items: MediaItem[]
  hasMore: boolean
  isLoading: boolean
  onLoadMore: () => void
  getItemProps: (item: MediaItem, index: number) => {
    ref: (element: HTMLElement | null) => void
    tabIndex: number
    role: string
    'aria-label': string
    onClick: () => void
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => void
  }
  sentinelProps: {
    ref: (element: HTMLElement | null) => void
    'aria-hidden': boolean
  }
}

export function MediaGrid({
  items,
  hasMore,
  isLoading,
  onLoadMore,
  getItemProps,
  sentinelProps,
}: MediaGridProps) {
  return (
    <section className="media-grid-shell">
      <div className="media-grid">
        {items.map((item, index) => {
          const bindings = getItemProps(item, index)
          return (
            <button key={`${item.kind}-${item.id}`} type="button" className={`media-card media-card--${item.kind}`} {...bindings}>
              <img src={item.poster} alt={item.alt ?? item.title} loading="lazy" />
              <div className="media-card__overlay">
                <div className="media-card__meta">
                  <span>{item.kind === 'video' ? 'Video' : 'Photo'}</span>
                  {item.duration ? <span>{Math.max(1, Math.round(item.duration))}s</span> : null}
                </div>
                <div className="media-card__caption">
                  <h3>{item.title}</h3>
                  <p>{item.photographer}</p>
                </div>
                <div className="media-card__footer">
                  <span>
                    <ArrowUpRight size={14} />
                    Open
                  </span>
                  <span>
                    <Heart size={14} />
                    {formatCompactNumber(Math.max(item.width * item.height, 1))}
                  </span>
                </div>
              </div>
              {item.kind === 'video' ? (
                <span className="media-card__badge">
                  <Video size={12} />
                  Reel
                </span>
              ) : null}
            </button>
          )
        })}
      </div>

      <div className="load-more-row">
        <button type="button" className="cta-button cta-button--ghost" onClick={onLoadMore} disabled={!hasMore || isLoading}>
          {isLoading ? 'Loading more...' : hasMore ? 'Load more' : 'No more results'}
        </button>
      </div>

      <div {...sentinelProps} className="load-more-sentinel" />
    </section>
  )
}
