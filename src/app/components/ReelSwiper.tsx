import { ChevronUp, Play } from 'lucide-react'
import type { MediaItem } from 'media-react'
import { pickVideoSource } from '../media'

export interface ReelSwiperProps {
  items: MediaItem[]
  activeIndex: number
  getItemProps: (index: number) => {
    ref: (element: HTMLElement | null) => void
    'data-index': number
    'aria-label': string
  }
}

export function ReelSwiper({ items, activeIndex, getItemProps }: ReelSwiperProps) {
  return (
    <section className="reel-shell">
      <div className="reel-intro">
        <div>
          <span className="lightbox-kicker">Vertical playback</span>
          <h2>Reels that feel native to the feed</h2>
        </div>
        <div className="reel-hint">
          <ChevronUp size={14} />
          Scroll to switch active video
        </div>
      </div>

      <div className="reel-track">
        {items.map((item, index) => (
          <article key={`${item.kind}-${item.id}`} className={`reel-card${index === activeIndex ? ' is-active' : ''}`} {...getItemProps(index)}>
            <video
              className="reel-card__video"
              src={item.kind === 'video' ? pickVideoSource(item.video!) : undefined}
              poster={item.poster}
              controls
              muted
              playsInline
              loop
            />
            <div className="reel-card__overlay">
              <span className="reel-card__badge">
                <Play size={12} />
                {item.kind}
              </span>
              <h3>{item.title}</h3>
              <p>{item.photographer}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
