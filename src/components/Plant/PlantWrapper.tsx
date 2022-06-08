import PlantDetail from './PlantDetail';
import PlantFunctionalities from './PlantFunctionalities';
import PlantPropertiesTab from './PlantProperties';
import { useParams } from 'react-router-dom';
import PlantExtract from './PlantExtract';

const PlantWrapper = () => {
  const { plantId } = useParams();
  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <PlantDetail plantId={Number(plantId)} />
        <PlantFunctionalities plantId={Number(plantId)} />
        <PlantExtract plantId={Number(plantId)} />
        <PlantPropertiesTab plantId={Number(plantId)} />
      </div>
    </section>
  );
};
export default PlantWrapper;
