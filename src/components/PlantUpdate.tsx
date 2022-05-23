import { useLocation } from 'react-router-dom';

const PlantUpdate = () => {
  const { state } = useLocation();

  return (
    <div>
      <div>{JSON.stringify(state.data)}</div>
    </div>
  );
};

export default PlantUpdate;
