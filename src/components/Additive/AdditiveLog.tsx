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

  const [showLogs, setShowLogs] = useState(false);
  const handleToggleLog = () => {
    setShowLogs(!showLogs);
    if (showLogs) {
      console.log(showLogs);
      dispatch(getAdditiveActivityLogs(additiveId));
    }
  };
  console.log(additiveLogdetail);
  return (
    <>
      <Link to="" className="" onClick={handleToggleLog}>
        {showLogs ? 'Hide' : 'Show'}
        <span>
          <ImageLoader name="show.svg" className="imgFirst img-fluid" />
          <ImageLoader name="show-green.svg" className="imghover img-fluid" />
        </span>
      </Link>
      {showLogs && (
        <DataGrid
          dataGridSettings={{
            ...ADDITIVE_LOG_GRID_SETTINGS,
            //limit: additiveLogdetail.totalResultCount,
            showResult: false,
          }}
          gridData={{
            ...additiveLogdetail,
            //totalResultCount: additiveLogdetail.totalResultCount,
          }}
          customColumns={{
            user: UserDateCell,
          }}
        />
      )}
    </>
  );
};
export default AdditiveLog;
