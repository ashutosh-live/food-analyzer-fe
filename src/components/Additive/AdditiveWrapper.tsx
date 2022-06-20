import { useParams } from 'react-router-dom';
import AdditiveDetail from './AdditiveDetail';
import { useAppDispatch } from '../../hooks';
import { useEffect } from 'react';

import { getTabPropsValues } from '../../slices/additiveDetail';
import PlantReplacement from './PlantReplacement';

const AdditiveWrapper = () => {
  const dispatch = useAppDispatch();
  const additiveId = +(useParams().additiveId || 0);
  useEffect(() => {
    dispatch(getTabPropsValues('additiveDetail', additiveId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveId]);
  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <AdditiveDetail additiveId={additiveId} />
        <PlantReplacement additiveId={additiveId} />
      </div>
    </section>
  );
};

export default AdditiveWrapper;
