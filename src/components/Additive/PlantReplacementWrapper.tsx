import { useEffect, useState } from 'react';
import PlantFunctionalities from '../Plant/PlantFunctionalities';
import PlantProperties from '../Plant/PlantProperties';
import { Link } from 'react-router-dom';

import { useAppDispatch } from '../../hooks';

import {
  getPlantFunctionalitiesByFunctionality,
  getLookUp,
  getPlantPartsLookUp,
  getSourceLookUp,
  getPlantExtractionsByPlantPart,
  getPlantFormsLookUp,
} from '../../slices/plantDetail';
import { PlantFunctionality } from '../../utils/types';

interface PlantReplacementWrapperProps {
  plantId: number;
  plantName: string;
  functionality: number;
}
const PlantReplacementWrapper = ({
  plantId,
  plantName,
  functionality,
}: PlantReplacementWrapperProps) => {
  const dispatch = useAppDispatch();
  const [showProperties, setShowProperties] = useState(false);
  useEffect(() => {
    dispatch(getPlantFunctionalitiesByFunctionality(plantId, functionality));
    dispatch(getLookUp());
    dispatch(getPlantPartsLookUp());
    dispatch(getSourceLookUp());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);

  const handleRowClick = (rowItem: {
    id: number;
    data: PlantFunctionality;
  }) => {
    const plantPart = rowItem.data?.plantPart?.value;
    dispatch(getPlantExtractionsByPlantPart(plantId, plantPart));
    dispatch(getPlantFormsLookUp());
    setShowProperties(true);
  };
  console.log('Additive Functionality-', functionality);

  return (
    <div className="plantsTabs-container">
      <div className="table-title">
        <h3>
          <Link to={`/plants/${plantId}`}>
            {plantName} - {plantId}
          </Link>
        </h3>
        <div className="rightbtn-Section">
          <ul className="action-btn">
            <li>
              <Link to="#">Cancel</Link>
            </li>
            <li>
              <Link to="#" className="active">
                Add Replacement
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <PlantFunctionalities
        plantId={plantId}
        plantName={plantName}
        onRowClick={handleRowClick}
      />
      {showProperties && <PlantProperties plantId={plantId} />}
    </div>
  );
};
export default PlantReplacementWrapper;
