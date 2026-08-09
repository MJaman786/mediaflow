// src/hooks/media/useCuratedPhotos.ts
import { useQuery } from '@tanstack/react-query';
import { CURATED_PHOTOS } from '../../constants/urls';
import makeRequest from '../../utils/helpers/MakeRequest';
import type { PexelsPhotoResponse } from '../../types/Media';

interface CuratedParams {
  page?: number;
  per_page?: number;
}

const fetchCuratedPhotos = async (params: CuratedParams) => {
  const res = await makeRequest<PexelsPhotoResponse>({
    pathname: CURATED_PHOTOS,
    method: 'GET',
    params: { ...params },
  });
  return res?.data;
};

export default function useCuratedPhotos(params: CuratedParams = {}) {
  return useQuery({
    queryKey: ['curated-photos', params],
    queryFn: () => fetchCuratedPhotos(params)
  });
}