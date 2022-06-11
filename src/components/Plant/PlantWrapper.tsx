import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

import PlantDetail from './PlantDetail';
import PlantFunctionalities from './PlantFunctionalities';
import PlantPropertiesTab from './PlantProperties';
import PlantExtract from './PlantExtract';
import { useAppDispatch } from '../../hooks';

import {
  getPlantFunctionalities,
  getLookUp,
  getPlantPartsLookUp,
  getSourceLookUp,
  getPlantData,
  getPlantExtractions,
  getPlantFormsLookUp,
} from '../../slices/plantDetail';

const PlantWrapper = () => {
  const dispatch = useAppDispatch();
  const plantId = +(useParams().plantId || 0);

  useEffect(() => {
    dispatch(getPlantData(plantId));
    dispatch(getPlantFunctionalities(plantId));
    dispatch(getLookUp());
    dispatch(getPlantPartsLookUp());
    dispatch(getSourceLookUp());
    dispatch(getPlantExtractions(plantId));
    dispatch(getPlantFormsLookUp());

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);

  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <PlantDetail plantId={plantId} />
        <PlantFunctionalities plantId={plantId} />
        <PlantExtract plantId={plantId} />
        <PlantPropertiesTab plantId={plantId} />
      </div>
    </section>
  );
};
export default PlantWrapper;
