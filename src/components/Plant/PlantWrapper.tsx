import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

import PlantDetail from './PlantDetail';
import PlantFunctionalities from './PlantFunctionalities';
import PlantProperties from './PlantProperties';
import PlantExtract from './PlantExtract';
import { useAppDispatch, useAppSelector } from '../../hooks';

import {
  getPlantFunctionalities,
  getLookUp,
  getPlantPartsLookUp,
  getSourceLookUp,
  getPlantData,
  getPlantExtractions,
  getPlantFormsLookUp,
} from '../../slices/plantDetail';
import { hideOverlay, showOverlay } from '../../slices/Overlay';
import PlantLog from './PlantLog';
import { PLANT_LOG_PERMISSION } from '../../utils/constants';
import NotFound from '../NotFound';

const PlantWrapper = () => {
  const dispatch = useAppDispatch();
  const plantId = +(useParams().plantId || 0);

  useEffect(() => {
    (async () => {
      dispatch(showOverlay());
      await dispatch(
        getPlantData(plantId, () => {
          dispatch(getPlantFunctionalities(plantId));
          dispatch(getPlantExtractions(plantId));
          dispatch(hideOverlay());
          dispatch(getLookUp());
          dispatch(getPlantPartsLookUp());
          dispatch(getSourceLookUp());
          dispatch(getPlantFormsLookUp());
        })
      );
      dispatch(hideOverlay());
    })();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);
  const { plantFunctionalities, plantExtractions, errorMsg } = useAppSelector(
    (state) => state.plantDetail
  );
  const authRoles = useAppSelector((state) => state.auth.userDetails?.roleIds);
  if (errorMsg && errorMsg === 'GEN0012') return <NotFound homeUrl="/plants" />;
  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <PlantDetail plantId={plantId} />
        <PlantFunctionalities
          plantId={plantId}
          plantFunctionalities={plantFunctionalities}
        />
        <PlantExtract plantId={plantId} plantExtractions={plantExtractions} />
        <PlantProperties
          plantId={plantId}
          plantExtractions={plantExtractions}
          readOnly={false}
        />
        {PLANT_LOG_PERMISSION.some((v) => authRoles?.includes(v)) && (
          <PlantLog plantId={plantId} />
        )}
      </div>
    </section>
  );
};
export default PlantWrapper;
