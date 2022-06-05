import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import { useAppSelector, useAppDispatch } from '../../hooks';
import {
  getPlantScoreList,
  getPlantFilters,
  getPlantsGridData,
} from '../../slices/plant';
import { PLANT_GRID_SETTINGS } from '../../utils/constants';
import DashboardScore from '../DashboardScore';
import DataGrid from '../DataGrid';
import UserDateCell from '../DataGrid/UserDataCell';
import ImageLoader from '../ImageLoader';

import { GRID_FILTER_TYPE } from '../../utils/types';

const addValueKeyTmp = (fObj) =>
  Object.keys(fObj).reduce(
    (acc, k) => ({
      ...acc,
      [k]: {
        ...fObj[k],
        options: fObj[k].options.map((o) => ({ ...o, value: o.id })),
      },
    }),
    {}
  );

const PlantsDashboard = () => {
  const [isActive, setActive] = useState(true);
  const taskScoreList = useAppSelector((state) => state.plant.taskScoreList);
  const plantsGridFilterOptions = useAppSelector(
    (state) => state.plant.plantsFilterOptions
  );
  const plantsGridData = useAppSelector((state) => state.plant.plantsGridData);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    // Update the document title using the browser API
    dispatch(getPlantScoreList());
    dispatch(getPlantFilters());
    dispatch(
      getPlantsGridData(
        PLANT_GRID_SETTINGS.limit ? { limit: PLANT_GRID_SETTINGS.limit } : {}
      )
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggle = () => {
    setActive(!isActive);
  };

  const handleGridAttrChange = (val) => {
    const {
      page,
      sortKey,
      sortOrder,
      searchString,
      searchColumnList,
      selectedFilters,
    } = val;
    const filters = {
      page,
      ...(PLANT_GRID_SETTINGS.limit
        ? { limit: PLANT_GRID_SETTINGS.limit }
        : {}),
      ...(sortKey ? { sortKey, sortOrder } : {}),
      ...(searchString !== ''
        ? {
            searchColumnList: searchColumnList.map(({ id }) => id),
            searchString,
          }
        : {}),
      ...Object.keys(selectedFilters).reduce((acc, filterKey) => {
        const { type: filterType, value: filterVal } =
          selectedFilters[filterKey];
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
    dispatch(getPlantsGridData(filters));
  };

  const handleRowClick = (rowItem) => {
    navigate(`/plants/${rowItem.id}`);
  };

  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <div className="row">
          <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
            <div className="main-title">
              <h1>Plants Dashboard</h1>
              <div className="toggleSwitches">
                <Link to="" className="" onClick={handleToggle}>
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
            {isActive && <DashboardScore taskScoreList={taskScoreList} />}
          </div>
        </div>
        <DataGrid
          dataGridSettings={PLANT_GRID_SETTINGS}
          gridData={{
            ...plantsGridData,
            totalResultCount: plantsGridData.totalResultCount,
            page: plantsGridData.page - 1,
          }}
          filterOptionsMap={addValueKeyTmp(plantsGridFilterOptions)}
          onAttrChange={handleGridAttrChange}
          onRowsSelect={(rowIDList) => {}}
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

export default PlantsDashboard;
