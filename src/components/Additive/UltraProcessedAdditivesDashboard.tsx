import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import { useAppSelector, useAppDispatch } from '../../hooks';
import {
  getAdditiveScoreList,
  getAdditivesFilters,
  getAdditivesGridData,
  getAdditiveStages,
  getAssignedToLookUp,
  createAdditiveTasks,
  assignAdditiveTasks,
} from '../../slices/ultraProcessed';
import { setGridSelections } from '../../slices/dataGrid';
import { ADMIN_ROUTE_PERMISSION } from '../../utils/constants';
import DataGrid, { computeFilters } from '../DataGrid';
import UserDateCell from '../DataGrid/UserDataCell';
import SelectedRowActionBar from '../DataGrid/SelectedRowActionBar';
import ImageLoader from '../ImageLoader';

import {
  AdditiveTaskFormData,
  GRID_FILTER_TYPE,
  SORT_ORDER,
  TaskFormData,
  TaskScoreDetail,
} from '../../utils/types';
import AdditiveDashboardScore from './AdditiveDashboardScore';
import { checkPermission } from '../../utils/common';
import AssignWithCategory from './AssignWithCategory';
import {
  getFoodCategoriesLookUp,
  getProductCategoriesLookUp,
} from '../../slices/additiveDetail';
import { ULTRA_PROCESSSED_GRID_SETTINGS } from '../../utils/ultraProcessed';

const getGridFilterSelection = ({
  page = 1,
  sortKey = null,
  sortOrder = SORT_ORDER.NONE,
  searchString = '',
  selectedFilters = {},
  searchColumnList = computeFilters(ULTRA_PROCESSSED_GRID_SETTINGS.filterList)
    .searchColumnList,
}) => {
  const filters = {
    page,
    ...(ULTRA_PROCESSSED_GRID_SETTINGS.limit
      ? { limit: ULTRA_PROCESSSED_GRID_SETTINGS.limit }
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

const UltraProcessedAdditivesDashboard = () => {
  const authRoles = useAppSelector((state) => state.auth?.authRolesLabel);
  const taskScoreList = useAppSelector(
    (state) => state.ultraProcessed.taskScoreList
  );
  const additivesGridFilterOptions = useAppSelector(
    (state) => state.ultraProcessed.ultraProcessedFilterOptions
  );
  const additivesGridData = useAppSelector(
    (state) => state.ultraProcessed.ultraProcessedGridData
  );
  const dataGridSelections =
    useAppSelector(
      (state) => state.dataGrid[ULTRA_PROCESSSED_GRID_SETTINGS.dataGridID]
    ) || {};
  const stagesLookUp = useAppSelector(
    (state) => state.ultraProcessed.stagesLookUp
  );
  const assignedToLookUp = useAppSelector(
    (state) => state.ultraProcessed.assignedToLookUp
  );
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [isActive, setActive] = useState(true);
  const [selectedRowList, setSelectedRowList] = useState([]);
  const [showSelectedRow, setShowSelectedRow] = useState(false);
  const [showAssignWithCategory, setShowAssignWithCategory] = useState(false);

  useEffect(() => {
    // Update the document title using the browser API
    dispatch(getAdditiveScoreList());
    dispatch(getAdditivesFilters());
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
    navigate(`/ultra-processed/${rowItem.id}/`);
  };
  const handleScoreClick = ({
    statusId: value,
    statusName: label,
  }: TaskScoreDetail | Record<string, never>) => {
    const {
      dataGridID,
      paginationLimit = 5,
      limit = 10,
    } = ULTRA_PROCESSSED_GRID_SETTINGS;
    const updatedSelections = {
      ...dataGridSelections,
      page: 1,
      selectedFilters: {
        ...(dataGridSelections.selectedFilters || {}),
        currentStatus: {
          type: GRID_FILTER_TYPE.SELECT,
          value: value ? { value, label } : null,
        },
      },
    };
    dispatch(getAdditivesGridData(getGridFilterSelection(updatedSelections)));

    dispatch(
      setGridSelections({
        dataGridID,
        paginationLimit,
        limit,
        updatedSelections,
      })
    );
  };

  const createTask = (formData: TaskFormData) => {
    setSelectedRowList([]);
    dispatch(
      createAdditiveTasks(formData, selectedRowList, () => {
        dispatch(getAdditiveScoreList());
        dispatch(
          getAdditivesGridData(getGridFilterSelection(dataGridSelections))
        );
      })
    );
  };
  const createTaskWithCategory = (formData: AdditiveTaskFormData) => {
    setSelectedRowList([]);
    dispatch(assignAdditiveTasks(formData, selectedRowList));
  };
  const handleSelectedRows = (rowList: []) => {
    setSelectedRowList(rowList);
  };
  const handleAssignmentWithCategory = () => {
    setShowAssignWithCategory(true);
    setShowSelectedRow(false);
  };
  const handleAssignment = () => {
    setShowAssignWithCategory(false);
    setShowSelectedRow(true);
  };
  return (
    <>
      <section className="middle-wrapper">
        <div className="container-fluid">
          <div className="row">
            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
              <div className="main-title">
                <h1>Ultra Processed Dashboard</h1>
                <div className="rightAction-btn">
                  <div className="toggleSwitches">
                    {checkPermission(ADMIN_ROUTE_PERMISSION, authRoles) && (
                      <Link to="/additives/import">
                        Import CSV
                        <span>
                          <ImageLoader
                            name="upload-icon.png"
                            className="imgFirst img-fluid"
                          />
                          <ImageLoader
                            name="upload-icon-green.png"
                            className="imghover img-fluid"
                          />
                        </span>
                      </Link>
                    )}
                    <Link
                      to=""
                      className=""
                      onClick={() => {
                        setActive(!isActive);
                      }}
                    >
                      {isActive ? 'Hide' : 'Show'}
                      <span>
                        <ImageLoader
                          className="imgFirst img-fluid"
                          name="show.svg"
                        />
                        <ImageLoader
                          className="imghover img-fluid"
                          name="show-green.svg"
                        />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
              {isActive && (
                <AdditiveDashboardScore
                  taskScoreList={taskScoreList}
                  handleScoreClick={handleScoreClick}
                  selectedScore={
                    dataGridSelections?.selectedFilters?.currentStatus
                  }
                />
              )}
            </div>
          </div>
          <DataGrid
            dataGridSettings={{
              ...ULTRA_PROCESSSED_GRID_SETTINGS,
              dataGridID: 'ultra-processed-dashboard-data-grid',
              // headerKeyList: computeHeaders(ULTRA_PROCESSSED_GRID_SETTINGS, authRoles),
              // filterList: computeFilters(ULTRA_PROCESSSED_GRID_SETTINGS, authRoles),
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
            // onRowsSelect={
            //   TASK_EDIT_PERMISSION.some((v) => authRoles?.includes(v))
            //     ? handleSelectedRows
            //     : ''
            // }
            onRowsSelect={handleSelectedRows}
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
      {showSelectedRow && selectedRowList.length > 0 && (
        <SelectedRowActionBar
          selectedRowList={selectedRowList}
          stagesLookUp={stagesLookUp}
          assignedToLookUp={assignedToLookUp}
          handleRecordSave={(formData: TaskFormData) => createTask(formData)}
          handleRecordCancel={() => setShowSelectedRow(false)}
          authRoles={authRoles}
        />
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

export default UltraProcessedAdditivesDashboard;
