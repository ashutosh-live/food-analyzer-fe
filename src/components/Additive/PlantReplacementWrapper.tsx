import { useEffect } from 'react';
import PlantExtract from '../Plant/PlantExtract';
import PlantFunctionalities from '../Plant/PlantFunctionalities';
import PlantProperties from '../Plant/PlantProperties';

import { useAppDispatch } from '../../hooks';

import {
  getPlantFunctionalities,
  getLookUp,
  getPlantPartsLookUp,
  getSourceLookUp,
  getPlantExtractions,
  getPlantFormsLookUp,
} from '../../slices/plantDetail';

interface PlantReplacementWrapperProps {
  plantId: number;
  plantName: string;
}
const PlantReplacementWrapper = ({
  plantId,
  plantName,
}: PlantReplacementWrapperProps) => {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(getPlantFunctionalities(plantId));
    dispatch(getLookUp());
    dispatch(getPlantPartsLookUp());
    dispatch(getSourceLookUp());
    dispatch(getPlantExtractions(plantId));
    dispatch(getPlantFormsLookUp());

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);
  return (
    <div className="plantsTabs-container">      
      <div className="table-title">
        <h3>Grape Functionalities</h3>
        <div className="rightbtn-Section">
          <ul className="action-btn">
            <li>
              <a href="javascript:void(0);">Cancel</a>
            </li>           
            <li>
              <a href="javascript:void(0);" className="active">Add Replacement</a>                
            </li> 
          </ul>           
        </div>
      </div>
      <PlantFunctionalities plantId={plantId} plantName={plantName} />
      <PlantExtract plantId={plantId} plantName={plantName} />
      <PlantProperties plantId={plantId} />
    </div>
  );
};
export default PlantReplacementWrapper;
