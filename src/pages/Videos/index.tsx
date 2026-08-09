import { Helmet } from 'react-helmet-async';
import { lazy, memo } from 'react';
import LazyLoadingWrapper from '../../common/LazyLoading';
import LayoutWrapper from '../../common/Layout';

const RenderVideos = lazy(() => import('../../components/Videos'));
const MemoizedVideos = memo(RenderVideos);

export default function VideosPage() {
  return (
    <>
      <Helmet>
        <title>Videos – Media Explorer</title>
      </Helmet>
      <LayoutWrapper>
        <LazyLoadingWrapper>
          <MemoizedVideos />
        </LazyLoadingWrapper>
      </LayoutWrapper>
    </>
  );
}