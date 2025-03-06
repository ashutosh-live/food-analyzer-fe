import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  getAdditiveAssignmentData,
  getAdditivesAssignmentFilters,
  updateWorkStatusForAssignment,
} from '../../slices/additiveDetail';
import { ADDITIVE_ASSIGNMENTS } from '../../utils/additive';
import DataGrid, { computeFilters } from '../DataGrid';
import UserDateCell from '../DataGrid/UserDataCell';
import {
  GRID_FILTER_TYPE,
  GridRow,
  SORT_ORDER,
  WorkStatusData,
} from '../../utils/types';
import AdditiveAssignmentStatus from './AdditiveAssignmentStatus';
interface AdditiveAssignmentsProp {
  additiveId: number;
}
const getGridFilterSelection = ({
  page = 1,
  sortKey = null,
  sortOrder = SORT_ORDER.NONE,
  searchString = '',
  selectedFilters = {},
  searchColumnList = computeFilters(ADDITIVE_ASSIGNMENTS.filterList)
    .searchColumnList,
}) => {
  const filters = {
    page,
    ...(ADDITIVE_ASSIGNMENTS.limit
      ? { limit: ADDITIVE_ASSIGNMENTS.limit }
      : {}),
    ...(sortKey ? { sortKey, sortOrder } : {}),
    ...(searchString !== ''
      ? {
          searchColumnList: searchColumnList.map(({ id }) => id),
          searchString,
        }
      : {}),
    ...Object.keys(selectedFilters).reduce((acc, filterKey) => {
      const { type: filterType, value: filterVal } = selectedFilters[filterKey];
      if (filterType === GRID_FILTER_TYPE.SELECT) {
        return filterVal ? { ...acc, [filterKey]: filterVal.value } : acc;
      }
      return filterVal.start && filterVal.end
        ? {
            ...acc,
            [filterKey]: `${filterVal.start}-${filterVal.end}`,
          }
        : acc;
    }, {}),
  };
  return filters;
};
const AdditiveAssignments = ({ additiveId }: AdditiveAssignmentsProp) => {
  const dispatch = useAppDispatch();
  const { additiveAssignments, additiveAssignmentFilterOptions } =
    useAppSelector((state) => state.additiveDetail);
  const [showAdditiveStatus, setShowAdditiveStatus] = useState(false);
  const [additiveAssignmentId, setAdditiveAssignmentId] = useState<number>(0);
  const [workStatusData, setWorkStatusData] = useState<WorkStatusData>({});
  const dataGridSelections =
    useAppSelector(
      (state) => state.dataGrid[ADDITIVE_ASSIGNMENTS.dataGridID]
    ) || {};
  useEffect(() => {
    dispatch(
      getAdditiveAssignmentData(
        additiveId,
        getGridFilterSelection(dataGridSelections)
      )
    );
    dispatch(getAdditivesAssignmentFilters());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveId]);
  const {
    isAnimalBased,
    isUltraprocessed,
  } = useAppSelector((state) => state.additiveDetail);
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
          dispatch(
            getAdditiveAssignmentData(
              additiveId,
              getGridFilterSelection(dataGridSelections)
            )
          );
          setShowAdditiveStatus(false);
        }
      )
    );
  };
  const handleGridAttrChange = (val) => {
    dispatch(
      getAdditiveAssignmentData(additiveId, getGridFilterSelection(val))
    );
  };
  return (
    <>
      {/* <div className="showHideSection">
        <div className="small-title">
          <h2>Additive Assignments</h2>
        </div>
      </div> */}

      <DataGrid
        dataGridSettings={{
          ...ADDITIVE_ASSIGNMENTS,
          showResult: true,
          showTitle: true,
          title: (!(isUltraprocessed == 1 || isAnimalBased == 1))?`Additive Assignments`:"Ingredient Assignments",
        }}
        gridData={{
          ...additiveAssignments,
        }}
        filterOptionsMap={additiveAssignmentFilterOptions}
        onAttrChange={handleGridAttrChange}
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
