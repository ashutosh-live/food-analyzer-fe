import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import DashboardScore from '../DashboardScore';
// import RecordsGrid from './DataGrid/RecordsGrid';

import { useAppSelector, useAppDispatch } from '../../hooks';
import {
  getAdditiveScoreList,
  getAdditivesFilters,
  getAdditivesGridData,
} from '../../slices/additive';
import ImageLoader from '../ImageLoader';
import { ADDITIVE_GRID_SETTINGS } from '../../utils/constants';
import { GRID_FILTER_TYPE, SORT_ORDER } from '../../utils/types';
import DataGrid, { computeFilters } from '../DataGrid';
import UserDateCell from '../DataGrid/UserDataCell';

const getGridFilterSelection = ({
  page = 1,
  sortKey = null,
  sortOrder = SORT_ORDER.NONE,
  searchString = '',
  selectedFilters = {},
  searchColumnList = computeFilters(ADDITIVE_GRID_SETTINGS.filterList)
    .searchColumnList,
}) => {
  const filters = {
    page,
    ...(ADDITIVE_GRID_SETTINGS.limit
      ? { limit: ADDITIVE_GRID_SETTINGS.limit }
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
  const [isActive, setActive] = useState(true);
  const taskScoreList = useAppSelector((state) => state.additive.taskScoreList);
  const additivesGridFilterOptions = useAppSelector(
    (state) => state.additive.additivesFilterOptions
  );
  const additivesGridData = useAppSelector(
    (state) => state.additive.additivesGridData
  );
  const dataGridSelections =
    useAppSelector(
      (state) => state.dataGrid[ADDITIVE_GRID_SETTINGS.dataGridID]
    ) || {};
  const [selectedRowList, setSelectedRowList] = useState([]);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    // Update the document title using the browser API
    dispatch(getAdditiveScoreList());
    dispatch(getAdditivesFilters());
    dispatch(getAdditivesGridData(getGridFilterSelection(dataGridSelections)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggle = () => {
    setActive(!isActive);
  };

  const handleGridAttrChange = (val) => {
    dispatch(getAdditivesGridData(getGridFilterSelection(val)));
  };

  const handleRowClick = (rowItem) => {
    navigate(`/additives/${rowItem.id}`);
  };

  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <div className="row">
          <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
            <div className="main-title">
              <h1>Additives Dashboard</h1>
              <div className="toggleSwitches">
                <Link to="" className="" onClick={handleToggle}>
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
            {isActive && <DashboardScore taskScoreList={taskScoreList} />}
          </div>
        </div>
        <DataGrid
          dataGridSettings={ADDITIVE_GRID_SETTINGS}
          gridData={{
            ...additivesGridData,
            totalResultCount: additivesGridData.totalResultCount,
            page: additivesGridData.page - 1,
          }}
          filterOptionsMap={additivesGridFilterOptions}
          onAttrChange={handleGridAttrChange}
          selectedRowList={selectedRowList}
          onRowsSelect={(rowList) => {
            console.log(rowList);
            setSelectedRowList(rowList);
          }}
          // onRowEdit={(rowID) => {}}
          onRowClick={handleRowClick}
          onExport={() => {}}
          customColumns={{
            assignedTo: UserDateCell,
            lastUpdatedBy: UserDateCell,
          }}
        />
      </div>
    </section>
  );
};

export default AdditivesDashboard;
