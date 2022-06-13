import { useParams } from 'react-router-dom';
import AdditiveDetail from './AdditiveDetail';
import AdditiveFunctionalities from './AdditiveFunctionalities';
import PlantReplacement from './PlantReplacement';
import AdditiveTable from './AdditiveTable';

const AdditiveWrapper = () => {
  const { additiveId } = useParams();
  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <AdditiveDetail additiveId={Number(additiveId)} />
        <AdditiveFunctionalities additiveId={Number(additiveId)} />
        <PlantReplacement additiveId={Number(additiveId)} />
        <AdditiveTable additiveId={Number(additiveId)} />
      </div>
    </section>
  );
};

export default AdditiveWrapper;
