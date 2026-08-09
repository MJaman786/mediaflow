import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { createMediaCore, type MediaClient, type MediaClientOptions, type MediaEvent } from 'media-core'

export interface MediaNativeProviderProps {
  apiKey?: string
  client?: MediaClient
  options?: Omit<MediaClientOptions, 'apiKey'>
  children: ReactNode
}

const MediaNativeContext = createContext<MediaClient | null>(null)

export function MediaProvider({ apiKey, client, options, children }: MediaNativeProviderProps) {
  const value = useMemo(() => {
    if (client) return client
    return createMediaCore({
      apiKey: apiKey ?? '',
      ...options,
    })
  }, [apiKey, client, options])

  return <MediaNativeContext.Provider value={value}>{children}</MediaNativeContext.Provider>
}

export function useMediaClient() {
  const client = useContext(MediaNativeContext)
  if (!client) {
    throw new Error('useMediaClient must be used inside a MediaProvider.')
  }
  return client
}

export function useMediaEvents() {
  const client = useMediaClient()
  const [events, setEvents] = useState<MediaEvent[]>([])

  useEffect(() => {
    return client.subscribe((event) => {
      setEvents((current) => [event, ...current].slice(0, 20))
    })
  }, [client])

  return events
}

export function useMediaActivity() {
  const events = useMediaEvents()
  const viewed = events.filter((event) => event.type === 'view').length
  const downloaded = events.filter((event) => event.type === 'download').length

  return {
    events,
    viewed,
    downloaded,
  }
}

export type { MediaClient, MediaClientOptions, MediaEvent, MediaItem, Photo, Video } from 'media-core'
