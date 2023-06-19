import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  getAdditiveAssignmentData,
  updateWorkStatusForAssignment,
} from '../../slices/additiveDetail';
import { ADDITIVE_ASSIGNMENTS } from '../../utils/constants';
import DataGrid from '../DataGrid';
import UserDateCell from '../DataGrid/UserDataCell';
import { GridRow, WorkStatusData } from '../../utils/types';
import AdditiveAssignmentStatus from './AdditiveAssignmentStatus';
interface AdditiveAssignmentsProp {
  additiveId: number;
}
const AdditiveAssignments = ({ additiveId }: AdditiveAssignmentsProp) => {
  const dispatch = useAppDispatch();
  const additiveAssignments = useAppSelector(
    (state) => state.additiveDetail.additiveAssignments
  );
  const [showAdditiveStatus, setShowAdditiveStatus] = useState(false);
  const [additiveAssignmentId, setAdditiveAssignmentId] = useState<number>(0);
  const [workStatusData, setWorkStatusData] = useState<WorkStatusData>({});

  useEffect(() => {
    dispatch(getAdditiveAssignmentData(additiveId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveId]);

  const handleRowClick = (rowItem: GridRow) => {
    if (rowItem.data.userStatus.value && rowItem.data.userStatus.value == 1) {
      setShowAdditiveStatus(true);
      setAdditiveAssignmentId(+rowItem.id);
      setWorkStatusData({
        ...workStatusData,
        ['workStatus']: rowItem.data.workStatus.value
          ? +rowItem.data.workStatus.value
          : 0,
        ['additiveId']: additiveId,
        ['comment']: rowItem.data.currentComment.label
          ? rowItem.data.currentComment.label
          : '',
      });
    }
  };
  const handleCancel = () => {
    setShowAdditiveStatus(false);
  };

  const handleDoneModal = () => {
    dispatch(
      updateWorkStatusForAssignment(
        additiveAssignmentId,
        workStatusData,
        () => {
          dispatch(getAdditiveAssignmentData(additiveId));
          setShowAdditiveStatus(false);
        }
      )
    );
  };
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
        }}
        customColumns={{
          assignedTo: UserDateCell,
          lastUpdatedBy: UserDateCell,
        }}
        onRowClick={handleRowClick}
      />
      {showAdditiveStatus && (
        <AdditiveAssignmentStatus
          showAdditiveStatus={showAdditiveStatus}
          additiveId={additiveId}
          additiveAssignmentId={additiveAssignmentId}
          handleCancel={handleCancel}
          handleDoneModal={handleDoneModal}
          setWorkStatusData={setWorkStatusData}
          workStatusData={workStatusData}
        />
      )}
    </>
  );
};
export default AdditiveAssignments;
