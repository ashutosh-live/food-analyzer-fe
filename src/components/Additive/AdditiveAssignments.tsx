import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { getAdditiveAssignmentData } from '../../slices/additiveDetail';
import { ADDITIVE_ASSIGNMENTS, ADDITIVE_LOG_GRID_SETTINGS } from '../../utils/constants';
import DataGrid from '../DataGrid';
import UserDateCell from '../DataGrid/UserDataCell';
interface AdditiveAssignmentsProp {
  additiveId: number;
}
const AdditiveAssignments = ({ additiveId }: AdditiveAssignmentsProp) => {
  const dispatch = useAppDispatch();
  const additiveAssignments = useAppSelector(
    (state) => state.additiveDetail.additiveAssignments
  );
  useEffect(() => {
    dispatch(getAdditiveAssignmentData(additiveId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveId]);
  console.log(additiveAssignments);
  return (
    <>
      <div className="showHideSection">
        <div className="small-title">
          <h2>Additive Assignments</h2>
        </div>
      </div>

      <DataGrid
        dataGridSettings={{
          ...ADDITIVE_ASSIGNMENTS,
          showResult: false,
        }}
        gridData={{
          ...additiveAssignments,
          totalResultCount: additiveAssignments.totalResultCount,
        }}
        customColumns={{
          assignedTo: UserDateCell,
          lastUpdatedBy: UserDateCell,
        }}
      />
    </>
  );
};
export default AdditiveAssignments;
