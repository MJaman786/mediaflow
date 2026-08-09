import type { MediaItem, Photo, Video } from 'media-react'

function selectVideoFile(video: Video) {
  return (
    video.video_files.find((file) => file.quality === 'hd') ??
    video.video_files.find((file) => file.quality === 'sd') ??
    video.video_files[0]
  )
}

export function photoToItem(photo: Photo): MediaItem {
  return {
    id: photo.id,
    kind: 'photo',
    title: photo.alt?.trim() || `Photo by ${photo.photographer}`,
    url: photo.url,
    poster: photo.src.large2x ?? photo.src.large,
    sourceUrl: photo.url,
    photographer: photo.photographer,
    photographerUrl: photo.photographer_url,
    width: photo.width,
    height: photo.height,
    alt: photo.alt,
    photo,
  }
}

export function videoToItem(video: Video): MediaItem {
  return {
    id: video.id,
    kind: 'video',
    title: `Video by ${video.user.name}`,
    url: video.url,
    poster: video.image,
    sourceUrl: video.url,
    photographer: video.user.name,
    photographerUrl: video.user.url,
    width: video.width,
    height: video.height,
    duration: video.duration,
    video,
  }
}

export function formatCompactNumber(value: number) {
  return new Intl.NumberFormat('en', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value)
}

export function pickVideoSource(video: Video) {
  return selectVideoFile(video)?.link
}
