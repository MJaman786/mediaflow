// src/hooks/media/useSearchPhotos.ts
import { useQuery } from '@tanstack/react-query';
import { SEARCH_PHOTOS } from '../../constants/urls';
import makeRequest from '../../utils/helpers/MakeRequest';
import type { PexelsPhotoResponse, SearchPhotosParams } from '../../types/Media';

const fetchSearchPhotos = async (params: SearchPhotosParams) => {
    const res = await makeRequest<PexelsPhotoResponse>({
        pathname: SEARCH_PHOTOS,
        method: 'GET',
        params: { ...params },
    });
    return res?.data; // PexelsPhotoResponse
};

export default function useSearchPhotos(params: SearchPhotosParams) {
    return useQuery({
        queryKey: ['search-photos', params],
        queryFn: () => fetchSearchPhotos(params),
        enabled: !!params.query, // only run if query is not empty
    });
}