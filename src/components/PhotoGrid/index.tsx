import React from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import type { Photo } from '../../types/Media';

interface PhotoGridProps {
  photos: Photo[];
  loading: boolean;
  onPhotoClick: (photo: Photo) => void;
  hasNextPage?: boolean;
  loadMore?: () => void;
  isFetchingNextPage?: boolean;
}

const PhotoGrid: React.FC<PhotoGridProps> = ({
  photos,
  loading,
  onPhotoClick,
  hasNextPage,
  loadMore,
  isFetchingNextPage,
}) => {
  if (loading && photos.length === 0) {
    // Show skeleton grid
    return (
      <div className="grid">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="grid-item">
            <Skeleton height="100%" width="100%" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="grid">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className="grid-item"
            onClick={() => onPhotoClick(photo)}
          >
            <img
              src={photo.src.medium}
              alt={photo.alt || photo.photographer}
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {hasNextPage && (
        <div style={{ textAlign: 'center', marginTop: 'var(--space-lg)' }}>
          <button
            className="btn btn-secondary"
            onClick={loadMore}
            disabled={isFetchingNextPage}
          >
            {isFetchingNextPage ? 'Loading...' : 'Load More'}
          </button>
        </div>
      )}
    </>
  );
};

export default PhotoGrid;