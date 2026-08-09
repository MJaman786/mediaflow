// src/hooks/media/useGetVideo.ts
import { useQuery } from '@tanstack/react-query';
import { buildVideoUrl } from '../../constants/urls';
import makeRequest from '../../utils/helpers/MakeRequest';
import type { Video } from '../../types/Media';

const fetchVideo = async (id: number | string) => {
  const res = await makeRequest<Video>({
    pathname: buildVideoUrl(id),
    method: 'GET',
  });
  return res?.data;
};

export default function useGetVideo(id: number | string) {
  return useQuery({
    queryKey: ['video', id],
    queryFn: () => fetchVideo(id),
    enabled: !!id,
  });
}