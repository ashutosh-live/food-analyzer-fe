import { useParams } from 'react-router-dom';
import AdditiveDetail from './AdditiveDetail';
import { useAppDispatch } from '../../hooks';
import { useEffect } from 'react';

import {
  getAdditiveData,
  getProductCategoriesLookUp,
  getFoodCategoriesLookUp,
} from '../../slices/additiveDetail';

const AdditiveWrapper = () => {
  const dispatch = useAppDispatch();
  const additiveId = +(useParams().additiveId || 0);
  useEffect(() => {
    dispatch(getAdditiveData(additiveId));
    dispatch(getFoodCategoriesLookUp());
    dispatch(getProductCategoriesLookUp());

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveId]);
  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <AdditiveDetail additiveId={additiveId} />
      </div>
    </section>
  );
};

export default AdditiveWrapper;
