import { useEffect } from 'react';
import PlantExtract from '../Plant/PlantExtract';
import PlantFunctionalities from '../Plant/PlantFunctionalities';
import PlantProperties from '../Plant/PlantProperties';
import { useNavigate } from 'react-router-dom';

import { useAppDispatch } from '../../hooks';

import { getPlantFunctionalitiesByFunctionality } from '../../slices/plantDetail';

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
  useEffect(() => {
    dispatch(getPlantFunctionalitiesByFunctionality(plantId, functionality));
    //dispatch(getPlantExtractions(plantId, plantPart));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);
  const navigate = useNavigate();
  const handleRowClick = (rowItem: { id: any }) => {
    navigate(`/plants/${rowItem.id}`);
  };
  return (
    <div className="plantsTabs-container">
      <div className="container-fluid">
        <PlantFunctionalities
          plantId={plantId}
          plantName={plantName}
          onRowClick={handleRowClick}
        />
        {/* <PlantExtract plantId={plantId} plantName={plantName} />
        <PlantProperties plantId={plantId} /> */}
      </div>
    </div>
  );
};
export default PlantReplacementWrapper;
