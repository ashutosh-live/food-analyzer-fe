import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { getPlantActivityLogs } from '../../slices/plantDetail';
import { PLANT_LOG_GRID_SETTINGS } from '../../utils/constants';
import DataGrid from '../DataGrid';
import UserDateCell from '../DataGrid/UserDataCell';
import ImageLoader from '../ImageLoader';
interface PlantLogProp {
  plantId: number;
}
const PlantLog = ({ plantId }: PlantLogProp) => {
  const dispatch = useAppDispatch();
  const plantLogdetail = useAppSelector((state) => state.plantDetail.plantLog);

  const [showLogs, setShowLogs] = useState(false);
  const handleToggleLog = () => {
    setShowLogs(!showLogs);
    if (!showLogs) {
      dispatch(getPlantActivityLogs(plantId));
    }
  };

  //console.log(plantLogdetail);
  return (
    <>
      <div className="showHideSection">
        <div className="small-title">
          <h2>Activity Log</h2>
          <Link
            to="#"
            className={showLogs ? 'addBtn active' : 'addBtn'}
            onClick={handleToggleLog}
          >
            <span>
              <ImageLoader className="imgFirst img-fluid" name="plus.svg" />
              <ImageLoader
                className="imghover img-fluid"
                name="minus-green.svg"
              />
            </span>
          </Link>
        </div>
      </div>
      {showLogs && (
        <DataGrid
          dataGridSettings={{
            ...PLANT_LOG_GRID_SETTINGS,
            limit: plantLogdetail.totalResultCount,
            showResult: false,
          }}
          gridData={{
            ...plantLogdetail,
            totalResultCount: plantLogdetail.totalResultCount,
          }}
          customColumns={{
            taskAssigner: UserDateCell,
            taskAssignedTo: UserDateCell,
            createdBy: UserDateCell,
          }}
        />
      )}
    </>
  );
};
export default PlantLog;
