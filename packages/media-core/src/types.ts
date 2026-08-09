export type MediaKind = 'photo' | 'video'
export type MediaEventType = 'view' | 'download'

export interface MediaAuthor {
  id: number
  name: string
  url: string
}

export interface PhotoSourceSet {
  original: string
  large2x: string
  large: string
  medium: string
  small: string
  portrait: string
  landscape: string
  tiny: string
}

export interface Photo {
  id: number
  width: number
  height: number
  url: string
  photographer: string
  photographer_url: string
  photographer_id: number
  avg_color?: string
  src: PhotoSourceSet
  liked?: boolean
  alt?: string
}

export interface VideoFile {
  id?: number
  quality?: string
  file_type?: string
  width?: number
  height?: number
  fps?: number
  link: string
}

export interface VideoPicture {
  id?: number
  nr?: number
  picture?: string
}

export interface Video {
  id: number
  width: number
  height: number
  url: string
  image: string
  duration: number
  user: MediaAuthor
  video_files: VideoFile[]
  video_pictures?: VideoPicture[]
}

export interface PaginatedResponse<T> {
  page: number
  per_page: number
  total_results: number
  next_page?: string | null
  prev_page?: string | null
  results: T[]
}

export interface PhotoSearchParams {
  query: string
  page?: number
  per_page?: number
  orientation?: 'landscape' | 'portrait' | 'square'
  size?: 'large' | 'medium' | 'small'
  color?: string
  locale?: string
}

export interface CuratedPhotoParams {
  page?: number
  per_page?: number
}

export interface VideoSearchParams {
  query: string
  page?: number
  per_page?: number
  orientation?: 'landscape' | 'portrait' | 'square'
  min_width?: number
  min_height?: number
  min_duration?: number
  max_duration?: number
  locale?: string
}

export interface PopularVideoParams {
  page?: number
  per_page?: number
  min_width?: number
  min_height?: number
  min_duration?: number
  max_duration?: number
}

export interface MediaItem {
  id: number
  kind: MediaKind
  title: string
  url: string
  poster: string
  sourceUrl: string
  photographer: string
  photographerUrl: string
  width: number
  height: number
  duration?: number
  alt?: string
  photo?: Photo
  video?: Video
}

export interface MediaEvent {
  type: MediaEventType
  kind: MediaKind
  mediaId: number
  title: string
  url: string
  timestamp: string
  source?: string
}

export interface MediaClientErrorShape {
  status: number
  code: string
  message: string
  details?: unknown
}

export class MediaClientError extends Error implements MediaClientErrorShape {
  status: number
  code: string
  details?: unknown

  constructor(message: string, status = 500, code = 'media_client_error', details?: unknown) {
    super(message)
    this.name = 'MediaClientError'
    this.status = status
    this.code = code
    this.details = details
  }
}

export interface MediaClientOptions {
  apiKey: string
  baseUrl?: string
  cacheTimeMs?: number
  defaultPageSize?: number
  logger?: Pick<Console, 'info' | 'warn' | 'error'>
  fetcher?: typeof fetch
}

export interface MediaClient {
  searchPhotos(params: PhotoSearchParams): Promise<PaginatedResponse<Photo>>
  curatedPhotos(params?: CuratedPhotoParams): Promise<PaginatedResponse<Photo>>
  getPhoto(id: number): Promise<Photo>
  searchVideos(params: VideoSearchParams): Promise<PaginatedResponse<Video>>
  popularVideos(params?: PopularVideoParams): Promise<PaginatedResponse<Video>>
  getVideo(id: number): Promise<Video>
  trackView(input: MediaItem | MediaEvent): MediaEvent
  trackDownload(input: MediaItem | MediaEvent): MediaEvent
  subscribe(listener: (event: MediaEvent) => void): () => void
}
