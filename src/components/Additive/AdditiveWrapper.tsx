import { useParams } from 'react-router-dom';
import AdditiveDetail from './AdditiveDetail';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { useEffect } from 'react';

import {
  getReplacementGridData,
  getTabPropsValues,
} from '../../slices/additiveDetail';
import PlantReplacement from './PlantReplacement';

const AdditiveWrapper = () => {
  const dispatch = useAppDispatch();
  const additiveId = +(useParams().additiveId || 0);
  useEffect(() => {
    dispatch(getTabPropsValues('additiveDetail', additiveId));
    dispatch(getReplacementGridData(additiveId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveId]);
  const { additiveName, additiveFunctionality } = useAppSelector(
    (state) => state.additiveDetail
  );
  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <AdditiveDetail additiveId={additiveId} additiveName={additiveName} />
        <PlantReplacement
          additiveId={additiveId}
          functionality={additiveFunctionality}
        />
      </div>
    </section>
  );
};

export default AdditiveWrapper;
