import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { getAdditiveActivityLogs } from '../../slices/additiveDetail';
import { ADDITIVE_LOG_GRID_SETTINGS } from '../../utils/constants';
import DataGrid from '../DataGrid';
import UserDateCell from '../DataGrid/UserDataCell';
import ImageLoader from '../ImageLoader';
interface AdditiveLogProp {
  additiveId: number;
}
const AdditiveLog = ({ additiveId }: AdditiveLogProp) => {
  const dispatch = useAppDispatch();
  const additiveLogdetail = useAppSelector(
    (state) => state.additiveDetail.additiveLog
  );

  const [showLogs, setShowLogs] = useState(true);
  const handleToggleLog = () => {
    setShowLogs(!showLogs);
    if (!showLogs) {
      dispatch(getAdditiveActivityLogs(additiveId));
    }
  };
  return (
    <>
      <div className="showHideSection">
        <div className="small-title">
          <h2>Activity Log</h2>
          {/* <Link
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
          </Link> */}
        </div>
      </div>
      {showLogs && (
        <DataGrid
          dataGridSettings={{
            ...ADDITIVE_LOG_GRID_SETTINGS,
            limit: additiveLogdetail.totalResultCount,
            showResult: false,
          }}
          gridData={{
            ...additiveLogdetail,
            totalResultCount: additiveLogdetail.totalResultCount,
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
export default AdditiveLog;
