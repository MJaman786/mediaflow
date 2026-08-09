// src/hooks/media/useSearchVideos.ts
import { useQuery } from '@tanstack/react-query';
import { SEARCH_VIDEOS } from '../../constants/urls';
import makeRequest from '../../utils/helpers/MakeRequest';
import type { PexelsVideoResponse, SearchVideosParams } from '../../types/Media';

const fetchSearchVideos = async (params: SearchVideosParams) => {
  const res = await makeRequest<PexelsVideoResponse>({
    pathname: SEARCH_VIDEOS,
    method: 'GET',
    params: { ...params },
  });
  return res?.data;
};

export default function useSearchVideos(params: SearchVideosParams) {
  return useQuery({
    queryKey: ['search-videos', params],
    queryFn: () => fetchSearchVideos(params),
    enabled: !!params.query,
  });
}