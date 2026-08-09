import React, { useState } from 'react';
import SearchBar from '../Ui/Searchbar';
import { useSearchVideos } from '../../hooks/Media';
import Skeleton from 'react-loading-skeleton';

const Reels: React.FC = () => {
  const [query, setQuery] = useState('nature');
  const { data, status } = useSearchVideos({ query, per_page: 10 });
  const videos = data?.videos ?? [];

  const handleSearch = (q: string) => setQuery(q);

  if (status === 'pending') {
    return (
      <div>
        <SearchBar search={query} setSearch={handleSearch} />
        <div className="reel-container">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="reel-item">
              <Skeleton height="90vh" width="90vw" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (status === 'error') return <div>Error loading reels</div>;

  return (
    <div>
      <SearchBar search={query} setSearch={handleSearch} />
      <div className="reel-container">
        {videos.map((video) => (
          <div key={video.id} className="reel-item">
            <video
              src={video.video_files.find(f => f.quality === 'hd')?.link || video.video_files[0]?.link}
              controls
              poster={video.image}
              loop
              muted
              playsInline
              style={{ maxHeight: '90vh', maxWidth: '90vw' }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reels;