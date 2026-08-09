// src/hooks/media/useInfiniteSearchPhotos.ts
import { useInfiniteQuery } from '@tanstack/react-query';
import { SEARCH_PHOTOS } from '../../constants/urls';
import makeRequest from '../../utils/helpers/MakeRequest';
import type { PexelsPhotoResponse, SearchPhotosParams } from '../../types/Media';

const fetchPhotosPage = async ({ pageParam = 1, queryKey }: any) => {
  const [, params] = queryKey;
  const res = await makeRequest<PexelsPhotoResponse>({
    pathname: SEARCH_PHOTOS,
    method: 'GET',
    params: { ...params, page: pageParam },
  });
  return res?.data;
};

export default function useInfiniteSearchPhotos(params: SearchPhotosParams) {
  return useInfiniteQuery({
    queryKey: ['infinite-search-photos', params],
    queryFn: fetchPhotosPage,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      // If next_page is null, there are no more pages
      if (!lastPage?.next_page) return undefined;
      return lastPage.page + 1;
    },
    enabled: !!params.query,
  });
}