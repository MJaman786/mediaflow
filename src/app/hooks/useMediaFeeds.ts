import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { useMediaClient } from 'media-react'

export function useDiscoverFeeds(searchTerm: string) {
  const client = useMediaClient()

  const photos = useInfiniteQuery({
    queryKey: ['discover-photos', searchTerm],
    initialPageParam: 1,
    queryFn: ({ pageParam }) => {
      if (searchTerm.trim()) {
        return client.searchPhotos({ query: searchTerm, page: pageParam, per_page: 24 })
      }

      return client.curatedPhotos({ page: pageParam, per_page: 24 })
    },
    getNextPageParam: (lastPage) => (lastPage.next_page ? lastPage.page + 1 : undefined),
    staleTime: 45_000,
  })

  const videos = useInfiniteQuery({
    queryKey: ['discover-videos', searchTerm],
    initialPageParam: 1,
    queryFn: ({ pageParam }) => {
      if (searchTerm.trim()) {
        return client.searchVideos({ query: searchTerm, page: pageParam, per_page: 12 })
      }

      return client.popularVideos({ page: pageParam, per_page: 12 })
    },
    getNextPageParam: (lastPage) => (lastPage.next_page ? lastPage.page + 1 : undefined),
    staleTime: 45_000,
  })

  return { photos, videos }
}

export function usePhotoDetail(id: number | null) {
  const client = useMediaClient()

  return useQuery({
    queryKey: ['photo-detail', id],
    queryFn: () => client.getPhoto(id as number),
    enabled: typeof id === 'number',
    staleTime: 5 * 60_000,
  })
}

export function useVideoDetail(id: number | null) {
  const client = useMediaClient()

  return useQuery({
    queryKey: ['video-detail', id],
    queryFn: () => client.getVideo(id as number),
    enabled: typeof id === 'number',
    staleTime: 5 * 60_000,
  })
}
