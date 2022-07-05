import { useState } from 'react';
import { Link } from 'react-router-dom';
import ImageLoader from '../ImageLoader';
interface PlantLogProp {
  plantId: number;
}
const PlantLog = ({ plantId }: PlantLogProp) => {
  const [showLogs, setShowLogs] = useState(false);
  const handleToggleLog = () => {
    console.log(plantId);
    setShowLogs(true);
    
  };
  return (
    <Link to="" className="" onClick={handleToggleLog}>
      {showLogs ? 'Hide' : 'Show'}
      <span>
        <ImageLoader name="show.svg" className="imgFirst img-fluid" />
        <ImageLoader name="show-green.svg" className="imghover img-fluid" />
      </span>
    </Link>
    {plantLogs}
  );
};
export default PlantLog;
