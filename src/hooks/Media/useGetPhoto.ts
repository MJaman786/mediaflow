// src/hooks/media/useGetPhoto.ts
import { useQuery } from '@tanstack/react-query';
import { buildPhotoUrl } from '../../constants/urls';
import makeRequest from '../../utils/helpers/MakeRequest';
import type { Photo } from '../../types/Media';

const fetchPhoto = async (id: number | string) => {
  const res = await makeRequest<Photo>({
    pathname: buildPhotoUrl(id),
    method: 'GET',
  });
  return res?.data;
};

export default function useGetPhoto(id: number | string) {
  return useQuery({
    queryKey: ['photo', id],
    queryFn: () => fetchPhoto(id),
    enabled: !!id,
  });
}