// src/constants/urls.ts

// ─── Pexels API version ─────────────────────────────────
export const PEXELS_API_VERSION = 'v1';
export const PEXELS_BASE = 'https://api.pexels.com/v1';

// ─── Photo endpoints ────────────────────────────────────
export const SEARCH_PHOTOS = '/search';          // ?query=nature&per_page=10&page=1
export const CURATED_PHOTOS = '/curated';        // ?per_page=10&page=1
export const GET_PHOTO = '/photos/:id';          // /photos/12345

// ─── Video endpoints ────────────────────────────────────
export const SEARCH_VIDEOS = '/videos/search';   // ?query=nature&per_page=10&page=1
export const POPULAR_VIDEOS = '/videos/popular'; // ?per_page=10&page=1
export const GET_VIDEO = '/videos/videos/:id';   // /videos/videos/12345

// ─── Collections ──────────────────────────────────────
export const COLLECTIONS = '/collections';       // ?page=1&per_page=10
export const COLLECTION = '/collections/:id';    // /collections/abc123
export const COLLECTION_MEDIA = '/collections/:id/media'; // /collections/abc123/media

// ─── Helpers for dynamic paths ──────────────────────────
export const buildPhotoUrl = (id: number | string) => `/photos/${id}`;
export const buildVideoUrl = (id: number | string) => `/videos/videos/${id}`;
export const buildCollectionUrl = (id: string) => `/collections/${id}`;
export const buildCollectionMediaUrl = (id: string) => `/collections/${id}/media`;