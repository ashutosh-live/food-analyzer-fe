import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { getPlantActivityLogs } from '../../slices/plantDetail';
import ImageLoader from '../ImageLoader';
interface PlantLogProp {
  plantId: number;
}
const PlantLog = ({ plantId }: PlantLogProp) => {
  const dispatch = useAppDispatch();
  const plantLogdetail = useAppSelector((state) => state.plantDetail.plantLog);

  const [showLogs, setShowLogs] = useState(false);
  const handleToggleLog = () => {
    console.log(plantId);
    setShowLogs(!showLogs);
    if (showLogs) {
      dispatch(getPlantActivityLogs(plantId));
    }
  };
  return (
    <>
      <Link to="" className="" onClick={handleToggleLog}>
        {showLogs ? 'Hide' : 'Show'}
        <span>
          <ImageLoader name="show.svg" className="imgFirst img-fluid" />
          <ImageLoader name="show-green.svg" className="imghover img-fluid" />
        </span>
      </Link>
      {showLogs && console.log(plantLogdetail)}
    </>
  );
};
export default PlantLog;
