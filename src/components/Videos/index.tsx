import React, { useState } from 'react';
import SearchBar from '../Ui/Searchbar';
import { useSearchVideos } from '../../hooks/Media';
import Skeleton from 'react-loading-skeleton';
import type { Video } from '../../types/Media';

const Videos: React.FC = () => {
  const [query, setQuery] = useState('nature');
  const { data, status } = useSearchVideos({ query, per_page: 20 });
  const videos = data?.videos ?? [];

  const handleSearch = (q: string) => setQuery(q);

  if (status === 'pending') {
    return (
      <div>
        <SearchBar search={query} setSearch={handleSearch} />
        <div className="grid">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="grid-item">
              <Skeleton height="100%" width="100%" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (status === 'error') return <div>Error loading videos</div>;

  return (
    <div>
      <SearchBar search={query} setSearch={handleSearch} />
      <div className="grid">
        {videos.map((video) => (
          <div key={video.id} className="grid-item">
            <video
              src={video.video_files[0]?.link}
              poster={video.image}
              muted
              loop
              playsInline
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Videos;