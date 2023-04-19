import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { getAdditiveActivityLogs } from '../../slices/additiveDetail';
import { ADDITIVE_LOG_GRID_SETTINGS } from '../../utils/constants';
import DataGrid from '../DataGrid';
import UserDateCell from '../DataGrid/UserDataCell';
interface AdditiveLogProp {
  additiveId: number;
}
const AdditiveLog = ({ additiveId }: AdditiveLogProp) => {
  const dispatch = useAppDispatch();
  const additiveLogdetail = useAppSelector(
    (state) => state.additiveDetail.additiveLog
  );
  useEffect(() => {
    dispatch(getAdditiveActivityLogs(additiveId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveId]);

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
    </>
  );
};
export default AdditiveLog;
