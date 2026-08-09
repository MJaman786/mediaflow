// src/routes/routeConfig.ts
import { lazy } from 'react';
import NotFound from '../components/PageNotFound';

const ImagesPage = lazy(() => import('../pages/Images'));
const VideosPage = lazy(() => import('../pages/Videos'));
const ReelsPage = lazy(() => import('../pages/Reels'));
// const MediaDetailPage = lazy(() => import('../pages/MediaDetail'));

interface AppRoutes {
  path: string;
  element: React.ReactNode;
  activePage?: string;
}

export const AppRoutes: AppRoutes[] = [
  { path: '/', element: <ImagesPage />, activePage: 'Images' },
  { path: '/videos', element: <VideosPage />, activePage: 'Videos' },
  { path: '/reels', element: <ReelsPage />, activePage: 'Reels' },
  // { path: '/media/:id', element: <MediaDetailPage />, activePage: 'Media' },
  { path: '*', element: <NotFound /> },
];