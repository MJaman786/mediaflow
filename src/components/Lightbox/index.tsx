import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Photo } from '../../types/Media';

interface LightboxProps {
  photo: Photo | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

const Lightbox: React.FC<LightboxProps> = ({
  photo,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev && hasPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext && hasNext) onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext, hasPrev, hasNext]);

  if (!photo) return null;

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose}>
          <X size={24} />
        </button>

        <img src={photo.src.large2x} alt={photo.alt || photo.photographer} />

        <div className="lightbox-nav">
          {onPrev && hasPrev && (
            <button className="btn btn-secondary" onClick={onPrev}>
              <ChevronLeft size={18} /> Prev
            </button>
          )}
          {onNext && hasNext && (
            <button className="btn btn-secondary" onClick={onNext}>
              Next <ChevronRight size={18} />
            </button>
          )}
        </div>

        <div className="lightbox-info">
          <p className="text-body-sm">
            <strong>Photographer:</strong> {photo.photographer}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Lightbox;