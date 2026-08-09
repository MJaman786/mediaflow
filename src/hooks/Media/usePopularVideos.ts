// src/hooks/media/usePopularVideos.ts
import { useQuery } from '@tanstack/react-query';
import { POPULAR_VIDEOS } from '../../constants/urls';
import makeRequest from '../../utils/helpers/MakeRequest';
import type { PexelsVideoResponse } from '../../types/Media';

interface PopularVideosParams {
  page?: number;
  per_page?: number;
}

const fetchPopularVideos = async (params: PopularVideosParams) => {
  const res = await makeRequest<PexelsVideoResponse>({
    pathname: POPULAR_VIDEOS,
    method: 'GET',
    params: { ...params },
  });
  return res?.data;
};

export default function usePopularVideos(params: PopularVideosParams = {}) {
  return useQuery({
    queryKey: ['popular-videos', params],
    queryFn: () => fetchPopularVideos(params)
  });
}