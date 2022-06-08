import PlantDetail from './PlantDetail';
import Functionalities from './Functionalities';
import PlantPropertiesTab from './PlantProperties';
import { useParams } from 'react-router-dom';
import PlantExtract from './PlantExtract';

const PlantReview = () => {
  const { plantId } = useParams();
  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <PlantDetail plantId={Number(plantId)} />
        <Functionalities plantId={Number(plantId)} />
        <PlantExtract plantId={Number(plantId)} />
        <PlantPropertiesTab plantId={Number(plantId)} />
      </div>
    </section>
  );
};
export default PlantReview;
