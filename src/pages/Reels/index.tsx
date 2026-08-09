import { Helmet } from 'react-helmet-async';
import { lazy, memo } from 'react';
import LazyLoadingWrapper from '../../common/LazyLoading';
import LayoutWrapper from '../../common/Layout';

const RenderReels = lazy(() => import('../../components/Reels'));
const MemoizedReels = memo(RenderReels);

export default function ReelsPage() {
  return (
    <>
      <Helmet>
        <title>Reels – Media Explorer</title>
      </Helmet>
      <LayoutWrapper>
        <LazyLoadingWrapper>
          <MemoizedReels />
        </LazyLoadingWrapper>
      </LayoutWrapper>
    </>
  );
}