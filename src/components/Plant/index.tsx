import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import { useAppSelector, useAppDispatch } from '../../hooks';
import {
  getPlantScoreList,
  getPlantFilters,
  getPlantsGridData,
  getPlantStages,
  getAssignedToLookUp,
  createPlantTasks,
} from '../../slices/plant';
import { setGridSelections } from '../../slices/dataGrid';

import {
  PLANT_GRID_SETTINGS,
  TASK_EDIT_PERMISSION,
} from '../../utils/constants';
import DataGrid, { computeFilters } from '../DataGrid';
import UserDateCell from '../DataGrid/UserDataCell';
import SelectedRowActionBar from '../DataGrid/SelectedRowActionBar';
import ImageLoader from '../ImageLoader';

import {
  GridFilter,
  GridSettings,
  GRID_FILTER_TYPE,
  SORT_ORDER,
  TaskFormData,
  TaskScoreDetail,
} from '../../utils/types';
import PlantDashboardScore from './PlantDashboardScore';

const getGridFilterSelection = ({
  page = 1,
  sortKey = null,
  sortOrder = SORT_ORDER.NONE,
  searchString = '',
  selectedFilters = {},
  searchColumnList = computeFilters(PLANT_GRID_SETTINGS.filterList)
    .searchColumnList,
}) => {
  const filters = {
    page,
    ...(PLANT_GRID_SETTINGS.limit ? { limit: PLANT_GRID_SETTINGS.limit } : {}),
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

const PlantsDashboard = () => {
  const authRoles = useAppSelector((state) => state.auth?.authRolesLabel);
  const taskScoreList = useAppSelector((state) => state.plant.taskScoreList);
  const plantsGridFilterOptions = useAppSelector(
    (state) => state.plant.plantsFilterOptions
  );
  const plantsGridData = useAppSelector((state) => state.plant.plantsGridData);
  const dataGridSelections =
    useAppSelector((state) => state.dataGrid[PLANT_GRID_SETTINGS.dataGridID]) ||
    {};
  const stagesLookUp = useAppSelector((state) => state.plant.stagesLookUp);
  const assignedToLookUp = useAppSelector(
    (state) => state.plant.assignedToLookUp
  );
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [isActive, setActive] = useState(true);
  const [selectedRowList, setSelectedRowList] = useState([]);

  useEffect(() => {
    // Update the document title using the browser API
    dispatch(getPlantScoreList());
    dispatch(getPlantsGridData(getGridFilterSelection(dataGridSelections)));
    dispatch(getPlantFilters());
    dispatch(getPlantStages());
    dispatch(getAssignedToLookUp());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGridAttrChange = (val) => {
    dispatch(getPlantsGridData(getGridFilterSelection(val)));
  };

  const handleRowClick = (rowItem: { id: any }) => {
    navigate(`/plants/${rowItem.id}`);
  };

  const handleScoreClick = ({
    statusId: value,
    statusName: label,
  }: TaskScoreDetail | Record<string, never>) => {
    const { dataGridID, paginationLimit = 5, limit = 10 } = PLANT_GRID_SETTINGS;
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
    dispatch(getPlantsGridData(getGridFilterSelection(updatedSelections)));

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
      createPlantTasks(formData, selectedRowList, () => {
        dispatch(getPlantScoreList());
        dispatch(getPlantsGridData(getGridFilterSelection(dataGridSelections)));
      })
    );
  };
  const handleSelectedRows = (rowList: []) => {
    setSelectedRowList(rowList);
  };
  const computeHeaders = (
    plantGridSettings: GridSettings,
    authRoles: string[] | undefined
  ) => {
    const headerKeyList: string[] = plantGridSettings.headerKeyList;
    const gridHeaderMap = plantGridSettings.gridHeaderMap;
    headerKeyList &&
      authRoles &&
      headerKeyList.map((headerItem, index) => {
        gridHeaderMap[headerItem].role &&
          !gridHeaderMap[headerItem].role?.some((v) => authRoles.includes(v)) &&
          headerKeyList.splice(index, 1);
      });
    return headerKeyList;
  };
  const computeFilters = (
    plantGridSettings: GridSettings,
    authRoles: string[] | undefined
  ) => {
    const filterList: GridFilter[] | undefined = plantGridSettings.filterList;
    filterList &&
      authRoles &&
      filterList.map((filter, index) => {
        filter.role &&
          !filter.role?.some((v) => authRoles.includes(v)) &&
          filterList.splice(index, 1);
      });
    return filterList;
  };
  return (
    <>
      <section className="middle-wrapper">
        <div className="container-fluid">
          <div className="row">
            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
              <div className="main-title">
                <h1>Plants Dashboard</h1>
                <div className="rightAction-btn">
                  <div className="toggleSwitches">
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
                          name="show.svg"
                          className="imgFirst img-fluid"
                        />
                        <ImageLoader
                          name="show-green.svg"
                          className="imghover img-fluid"
                        />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
              {isActive && (
                <PlantDashboardScore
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
              ...PLANT_GRID_SETTINGS,
              // headerKeyList: computeHeaders(PLANT_GRID_SETTINGS, authRoles),
              // filterList: computeFilters(PLANT_GRID_SETTINGS, authRoles),
              // dataGridClass: TASK_EDIT_PERMISSION.some((v) =>
              //   authRoles?.includes(v)
              // )
              //   ? 'plant-dashboard-data-grid-admin'
              //   : 'plant-dashboard-data-grid-admin',
            }}
            gridData={{
              ...plantsGridData,
              totalResultCount: plantsGridData.totalResultCount,
              page: plantsGridData.page - 1,
            }}
            filterOptionsMap={plantsGridFilterOptions}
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
        <SelectedRowActionBar
          selectedRowList={selectedRowList}
          stagesLookUp={stagesLookUp}
          assignedToLookUp={assignedToLookUp}
          handleRecordSave={(formData: TaskFormData) => createTask(formData)}
          authRoles={authRoles}
        />
      )}
    </>
  );
};

export default PlantsDashboard;
