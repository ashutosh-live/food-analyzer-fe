import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import { useAppSelector, useAppDispatch } from '../../hooks';
import {
  getAdditivesGridData,
  getAdditiveStages,
  getAssignedToLookUp,
  assignAdditiveTasks,
  getAdditivesAssignmentFilters,
} from '../../slices/additiveAssignment';
import DataGrid, { computeFilters } from '../DataGrid';
import UserDateCell from '../DataGrid/UserDataCell';

import {
  AdditiveTaskFormData,
  GRID_FILTER_TYPE,
  SORT_ORDER,
  TaskFormData,
} from '../../utils/types';
import AssignWithCategory from './AssignWithCategory';
import {
  getFoodCategoriesLookUp,
  getProductCategoriesLookUp,
} from '../../slices/additiveDetail';
import { ADDITIVE_ASSIGNMENT_GRID_SETTINGS } from '../../utils/additive';

const getGridFilterSelection = ({
  page = 1,
  sortKey = null,
  sortOrder = SORT_ORDER.NONE,
  searchString = '',
  selectedFilters = {},
  searchColumnList = computeFilters(
    ADDITIVE_ASSIGNMENT_GRID_SETTINGS.filterList
  ).searchColumnList,
}) => {
  const filters = {
    page,
    ...(ADDITIVE_ASSIGNMENT_GRID_SETTINGS.limit
      ? { limit: ADDITIVE_ASSIGNMENT_GRID_SETTINGS.limit }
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

const AdditivesDashboard = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const authRoles = useAppSelector((state) => state.auth?.authRolesLabel);
  const additivesGridFilterOptions = useAppSelector(
    (state) => state.additiveAssignment.additivesFilterOptions
  );
  const additivesGridData = useAppSelector(
    (state) => state.additiveAssignment.additivesGridData
  );
  const dataGridSelections =
    useAppSelector(
      (state) => state.dataGrid[ADDITIVE_ASSIGNMENT_GRID_SETTINGS.dataGridID]
    ) || {};
  const stagesLookUp = useAppSelector(
    (state) => state.additiveAssignment.stagesLookUp
  );
  const assignedToLookUp = useAppSelector(
    (state) => state.additiveAssignment.assignedToLookUp
  );
  const [selectedRowList, setSelectedRowList] = useState([]);
  const [showAssignWithCategory, setShowAssignWithCategory] = useState(false);

  useEffect(() => {
    // Update the document title using the browser API
    dispatch(getAdditivesAssignmentFilters());
    dispatch(getAdditivesGridData(getGridFilterSelection(dataGridSelections)));
    dispatch(getAdditiveStages());
    dispatch(getAssignedToLookUp());
    dispatch(getProductCategoriesLookUp());
    dispatch(getFoodCategoriesLookUp());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGridAttrChange = (val) => {
    dispatch(getAdditivesGridData(getGridFilterSelection(val)));
  };
  const handleRowClick = (rowItem: { id: number | string }) => {
    window.open(`/additives/${rowItem.id}/`, '_blank');
  };

  const createTaskWithCategory = (formData: AdditiveTaskFormData) => {
    console.log(formData);
    alert(formData.dueDate);
    dispatch(assignAdditiveTasks(formData, selectedRowList));
  };

  const handleAssignmentWithCategory = () => {
    setShowAssignWithCategory(true);
  };

  return (
    <>
      <section className="middle-wrapper">
        <div className="container-fluid">
          <div className="row">
            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
              <div className="main-title">
                <h1>Additives Assignment Dashboard</h1>
              </div>
            </div>
          </div>
          <DataGrid
            dataGridSettings={{
              ...ADDITIVE_ASSIGNMENT_GRID_SETTINGS,
              // headerKeyList: computeHeaders(ADDITIVE_GRID_SETTINGS, authRoles),
              // filterList: computeFilters(ADDITIVE_GRID_SETTINGS, authRoles),
              // dataGridClass: TASK_EDIT_PERMISSION.some((v) =>
              //   authRoles?.includes(v)
              // )
              //   ? 'additive-dashboard-data-grid-admin'
              //   : 'additive-dashboard-data-grid',
            }}
            gridData={{
              ...additivesGridData,
              totalResultCount: additivesGridData.totalResultCount,
              page: additivesGridData.page - 1,
            }}
            filterOptionsMap={additivesGridFilterOptions}
            onAttrChange={handleGridAttrChange}
            selectedRowList={selectedRowList}
            selectionType="checkbox"
            //onRowsSelect={handleSelectedRows}
            onRowClick={handleRowClick}
            customColumns={{
              assignedTo: UserDateCell,
              lastUpdatedBy: UserDateCell,
            }}
          />
        </div>
      </section>
      {selectedRowList.length > 0 && (
        <div className="fixedBottom-bar">
          {selectedRowList.length && (
            <h3>{selectedRowList.length} records selected</h3>
          )}

          <div className="btnSectionCenter" aria-hidden="true">
            <Link
              className="btn-center"
              to="#"
              onClick={handleAssignmentWithCategory}
            >
              Assignment With Product & Food Category
            </Link>
            <Link className="btn-center" to="#" onClick={handleAssignment}>
              Default Assignment
            </Link>
          </div>
        </div>
      )}
      {showAssignWithCategory && selectedRowList.length > 0 && (
        <AssignWithCategory
          selectedRowList={selectedRowList}
          stagesLookUp={stagesLookUp}
          assignedToLookUp={assignedToLookUp}
          handleRecordSave={(formData: AdditiveTaskFormData) =>
            createTaskWithCategory(formData)
          }
          handleRecordCancel={() => setShowAssignWithCategory(false)}
          authRoles={authRoles}
        />
      )}
    </>
  );
};

export default AdditivesDashboard;
