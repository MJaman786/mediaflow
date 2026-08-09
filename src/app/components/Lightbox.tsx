import { ChevronLeft, ChevronRight, Download, X, Play } from 'lucide-react'
import type { MediaItem } from 'media-react'
import { pickVideoSource } from '../media'

export interface LightboxProps {
  isOpen: boolean
  item: MediaItem | null
  activeIndex: number
  totalCount: number
  onClose: () => void
  onNext: () => void
  onPrevious: () => void
  onDownload: (item: MediaItem) => void
}

export function Lightbox({ isOpen, item, activeIndex, totalCount, onClose, onNext, onPrevious, onDownload }: LightboxProps) {
  if (!isOpen || !item) return null

  return (
    <div className="lightbox-backdrop" role="presentation" onClick={onClose}>
      <section
        className="lightbox-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Media preview"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="icon-button icon-button--close" onClick={onClose} aria-label="Close preview">
          <X size={18} />
        </button>

        <div className="lightbox-media">
          {item.kind === 'video' ? (
            <video
              className="lightbox-media__video"
              src={pickVideoSource(item.video!)}
              poster={item.poster}
              controls
              autoPlay
              muted
              playsInline
            />
          ) : (
            <img className="lightbox-media__image" src={item.poster} alt={item.alt ?? item.title} />
          )}
        </div>

        <div className="lightbox-copy">
          <div>
            <span className="lightbox-kicker">
              {item.kind === 'video' ? 'Video detail' : 'Photo detail'} {activeIndex + 1} / {totalCount}
            </span>
            <h2>{item.title}</h2>
            <p>
              Shot by <a href={item.photographerUrl} target="_blank" rel="noreferrer">{item.photographer}</a>
            </p>
          </div>

          <div className="lightbox-actions">
            <button type="button" className="cta-button cta-button--ghost" onClick={onPrevious} disabled={activeIndex <= 0}>
              <ChevronLeft size={16} />
              Prev
            </button>
            <button type="button" className="cta-button" onClick={() => onDownload(item)}>
              <Download size={16} />
              Download
            </button>
            <button type="button" className="cta-button cta-button--ghost" onClick={onNext} disabled={activeIndex >= totalCount - 1}>
              Next
              <ChevronRight size={16} />
            </button>
          </div>

          {item.kind === 'video' ? (
            <div className="lightbox-note">
              <Play size={14} />
              Video files are selected from the best available Pexels source.
            </div>
          ) : null}
        </div>
      </section>
    </div>
  )
}
