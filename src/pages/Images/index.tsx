import { Helmet } from 'react-helmet-async';
import { lazy, memo } from 'react';
import LazyLoadingWrapper from '../../common/LazyLoading';
import LayoutWrapper from '../../common/Layout';

const RenderImages = lazy(() => import('../../components/Images'));
const MemoizedImages = memo(RenderImages);

export default function ImagesPage() {
  return (
    <>
      <Helmet>
        <title>Images – Media Explorer</title>
      </Helmet>
      <LayoutWrapper>
        <LazyLoadingWrapper>
          <MemoizedImages />
        </LazyLoadingWrapper>
      </LayoutWrapper>
    </>
  );
}