import { createCache } from './cache'
import { createEmitter } from './emitter'
import type {
  CuratedPhotoParams,
  MediaClient,
  MediaClientOptions,
  MediaEvent,
  MediaItem,
  PaginatedResponse,
  Photo,
  PhotoSearchParams,
  PopularVideoParams,
  Video,
  VideoSearchParams,
} from './types'
import { MediaClientError } from './types'

const DEFAULT_BASE_URL = 'https://api.pexels.com/v1'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function buildQuery(params: Record<string, unknown>) {
  const searchParams = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue
    searchParams.set(key, String(value))
  }
  return searchParams.toString()
}

function normalizeMediaError(error: unknown, fallbackMessage: string): MediaClientError {
  if (error instanceof MediaClientError) {
    return error
  }

  if (error instanceof Error) {
    return new MediaClientError(error.message || fallbackMessage, 500, 'media_network_error')
  }

  return new MediaClientError(fallbackMessage, 500, 'media_unknown_error', error)
}

function mapItem<T>(value: T): T {
  return value
}

async function parseJsonResponse(response: Response) {
  const contentType = response.headers.get('content-type') || ''
  if (!contentType.includes('application/json')) {
    return null
  }

  return response.json()
}

function normalizePaginatedResponse<T>(
  payload: unknown,
  key: 'photos' | 'videos' | 'results',
): PaginatedResponse<T> {
  if (!isRecord(payload)) {
    throw new MediaClientError('Unexpected response shape from Pexels.', 502, 'invalid_response_shape', payload)
  }

  const results = payload[key]
  if (!Array.isArray(results)) {
    throw new MediaClientError('Unexpected response shape from Pexels.', 502, 'invalid_response_shape', payload)
  }

  return {
    page: Number(payload.page ?? 1),
    per_page: Number(payload.per_page ?? results.length ?? 0),
    total_results: Number(payload.total_results ?? results.length ?? 0),
    next_page: typeof payload.next_page === 'string' ? payload.next_page : null,
    prev_page: typeof payload.prev_page === 'string' ? payload.prev_page : null,
    results: results as T[],
  }
}

function normalizeErrorPayload(payload: unknown, status: number, statusText: string) {
  if (isRecord(payload)) {
    return {
      message: typeof payload.message === 'string' ? payload.message : statusText,
      code: typeof payload.error === 'string' ? payload.error : `http_${status}`,
      details: payload,
    }
  }

  return {
    message: statusText || 'Request failed',
    code: `http_${status}`,
    details: payload,
  }
}

function toMediaEvent(input: MediaItem | MediaEvent, type: MediaEvent['type']): MediaEvent {
  if ('kind' in input && 'timestamp' in input) {
    return input
  }

  return {
    type,
    kind: input.kind,
    mediaId: input.id,
    title: input.title,
    url: input.sourceUrl,
    timestamp: new Date().toISOString(),
    source: input.sourceUrl,
  }
}

function pick<T>(value: T | undefined, fallback: T) {
  return value === undefined ? fallback : value
}

export function createMediaCore(options: MediaClientOptions): MediaClient {
  const apiKey = options.apiKey.trim()
  if (!apiKey) {
    throw new MediaClientError('A Pexels API key is required.', 401, 'missing_api_key')
  }

  const baseUrl = options.baseUrl ?? DEFAULT_BASE_URL
  const cache = createCache(options.cacheTimeMs ?? 60_000)
  const emitter = createEmitter()
  const fetcher = options.fetcher ?? fetch
  const logger = options.logger ?? console
  const inFlight = new Map<string, Promise<unknown>>()

  const unsubscribe = emitter.subscribe((event) => {
    logger.info?.(`[media-core] ${event.type}`, event)
  })

  void unsubscribe

  async function request<T>(pathname: string, params: Record<string, unknown> = {}): Promise<T> {
    const query = buildQuery(params)
    const cacheKey = `${pathname}?${query}`
    const cached = cache.get<T>(cacheKey)
    if (cached) {
      return cached
    }

    const pending = inFlight.get(cacheKey)
    if (pending) {
      return pending as Promise<T>
    }

    const promise = (async () => {
      const url = `${baseUrl}${pathname}${query ? `?${query}` : ''}`
      const response = await fetcher(url, {
        method: 'GET',
        headers: {
          Authorization: apiKey,
          'Content-Type': 'application/json',
        },
      })

      const payload = await parseJsonResponse(response)

      if (!response.ok) {
        const errorPayload = normalizeErrorPayload(payload, response.status, response.statusText)
        throw new MediaClientError(errorPayload.message, response.status, errorPayload.code, errorPayload.details)
      }

      cache.set(cacheKey, payload)
      return payload as T
    })()

    inFlight.set(cacheKey, promise)

    try {
      return await promise
    } catch (error) {
      throw normalizeMediaError(error, 'Unable to load media data.')
    } finally {
      inFlight.delete(cacheKey)
    }
  }

  function normalizePhoto(photo: Photo): Photo {
    return mapItem(photo)
  }

  function normalizeVideo(video: Video): Video {
    return mapItem(video)
  }

  async function searchPhotos(params: PhotoSearchParams): Promise<PaginatedResponse<Photo>> {
    const payload = await request<unknown>('/search', {
      ...params,
      per_page: pick(params.per_page, options.defaultPageSize ?? 24),
      query: params.query.trim(),
    })
    const normalized = normalizePaginatedResponse<Photo>(payload, 'photos')
    return {
      ...normalized,
      results: normalized.results.map(normalizePhoto),
    }
  }

  async function curatedPhotos(params: CuratedPhotoParams = {}): Promise<PaginatedResponse<Photo>> {
    const payload = await request<unknown>('/curated', {
      ...params,
      per_page: pick(params.per_page, options.defaultPageSize ?? 24),
    })
    const normalized = normalizePaginatedResponse<Photo>(payload, 'photos')
    return {
      ...normalized,
      results: normalized.results.map(normalizePhoto),
    }
  }

  async function getPhoto(id: number): Promise<Photo> {
    return normalizePhoto(await request<Photo>(`/photos/${id}`))
  }

  async function searchVideos(params: VideoSearchParams): Promise<PaginatedResponse<Video>> {
    const payload = await request<unknown>('/videos/search', {
      ...params,
      per_page: pick(params.per_page, options.defaultPageSize ?? 12),
      query: params.query.trim(),
    })
    const normalized = normalizePaginatedResponse<Video>(payload, 'videos')
    return {
      ...normalized,
      results: normalized.results.map(normalizeVideo),
    }
  }

  async function popularVideos(params: PopularVideoParams = {}): Promise<PaginatedResponse<Video>> {
    const payload = await request<unknown>('/videos/popular', {
      ...params,
      per_page: pick(params.per_page, options.defaultPageSize ?? 12),
    })
    const normalized = normalizePaginatedResponse<Video>(payload, 'videos')
    return {
      ...normalized,
      results: normalized.results.map(normalizeVideo),
    }
  }

  async function getVideo(id: number): Promise<Video> {
    return normalizeVideo(await request<Video>(`/videos/videos/${id}`))
  }

  function emit(type: MediaEvent['type'], input: MediaItem | MediaEvent) {
    const event = toMediaEvent(input, type)
    emitter.emit(event)
    return event
  }

  return {
    searchPhotos,
    curatedPhotos,
    getPhoto,
    searchVideos,
    popularVideos,
    getVideo,
    trackView: (input) => emit('view', input),
    trackDownload: (input) => emit('download', input),
    subscribe: emitter.subscribe,
  }
}

export type { MediaClientErrorShape, MediaClientOptions, MediaEvent, MediaItem, PaginatedResponse, Photo, Video } from './types'
