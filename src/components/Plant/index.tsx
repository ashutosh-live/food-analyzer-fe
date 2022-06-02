import PlantDetail from './PlantDetail';
import Functionalities from './Functionalities';
import PlantPropertiesTab from './PlantPropertiesTab';
import { useParams } from 'react-router-dom';

const Plant = () => {
  const { plantId } = useParams();
  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <PlantDetail plantId={Number(plantId)} />;
        <div className="row">
          <div className="plantsParts-container">
            <div className="add-functionalities">
              <Functionalities plantId={Number(plantId)} />
              <PlantPropertiesTab plantId={Number(plantId)} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Plant;
