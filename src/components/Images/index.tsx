import React, { useState, useCallback } from 'react';
import SearchBar from '../Ui/Searchbar';
import PhotoGrid from '../../components/PhotoGrid';
import Lightbox from '../../components/Lightbox';
import { useInfiniteSearchPhotos } from '../../hooks/Media';
import type { Photo } from '../../types/Media';

const Images: React.FC = () => {
  const [query, setQuery] = useState('nature');
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
  } = useInfiniteSearchPhotos({ query, per_page: 20 });

  const photos = data?.pages.flatMap(page => page.photos) ?? [];

  const handleSearch = useCallback((q: string) => {
    setQuery(q);
  }, []);

  const handlePhotoClick = (photo: Photo) => {
    const index = photos.findIndex(p => p.id === photo.id);
    setCurrentIndex(index);
    setSelectedPhoto(photo);
  };

  const handleCloseLightbox = () => setSelectedPhoto(null);

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSelectedPhoto(photos[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (currentIndex < photos.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedPhoto(photos[currentIndex + 1]);
    }
  };

  return (
    <div>
      <SearchBar search={query} setSearch={handleSearch} />
      <PhotoGrid
        photos={photos}
        loading={status === 'pending'}
        onPhotoClick={handlePhotoClick}
        hasNextPage={!!hasNextPage}
        loadMore={() => fetchNextPage()}
        isFetchingNextPage={isFetchingNextPage}
      />
      <Lightbox
        photo={selectedPhoto}
        onClose={handleCloseLightbox}
        onPrev={handlePrev}
        onNext={handleNext}
        hasPrev={currentIndex > 0}
        hasNext={currentIndex < photos.length - 1}
      />
    </div>
  );
};

export default Images;