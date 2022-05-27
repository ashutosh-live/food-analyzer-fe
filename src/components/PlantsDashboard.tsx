import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import getTime from 'date-fns/getTime';

import { useAppSelector, useAppDispatch } from '../hooks';
import {
  getPlantScoreList,
  getPlantFilters,
  getPlantsGridData,
} from '../slices/plant';
import { getPlantData, getPlantFunctionalities } from '../slices/plantDetail';

import { PLANT_GRID_SETTINGS, DEFAULT_DATE_FORMAT } from '../utils/constants';

import ImageLoader from './ImageLoader';
import DashboardScore from './DashboardScore';
import DataGrid from './DataGrid';
import UserDateCell from './DataGrid/UserDataCell';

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
    dispatch(getPlantsGridData({}));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggle = () => {
    setActive(!isActive);
  };

  const handleGridAttrChange = (val) => {
    const { page, searchString, searchColumnList, filterOptions } = val;
    const filters = {
      page,
      ...(searchString !== ''
        ? {
            searchColumnList: searchColumnList.map(({ id }) => id),
            searchString,
          }
        : {}),
      ...Object.keys(filterOptions).reduce((acc, filterKey) => {
        const filterVal = filterOptions[filterKey];
        if (typeof filterVal === 'string') {
          return filterVal !== 'none'
            ? { ...acc, [filterKey]: filterVal }
            : acc;
        }
        return filterVal.start && filterVal.end
          ? {
              ...acc,
              [filterKey]: `${getTime(filterVal.start)}-${getTime(
                filterVal.end
              )}`,
            }
          : acc;
      }, {}),
    };
    dispatch(getPlantsGridData(filters));
  };

  const handleRowClick = (rowItem) => {
    console.log(rowItem);
    dispatch(getPlantData(rowItem.id));
    dispatch(getPlantFunctionalities(rowItem.id));

    navigate(`/plants/details`);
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
          headerMap={PLANT_GRID_SETTINGS.gridHeaderMap}
          headerList={PLANT_GRID_SETTINGS.headerKeyList}
          totalResultCount={plantsGridData.totalResultCount}
          rowList={plantsGridData.rowList}
          filterOptionsMap={plantsGridFilterOptions}
          page={plantsGridData.page}
          limit={50}
          stylesMap={PLANT_GRID_SETTINGS.stylesMap}
          filterList={PLANT_GRID_SETTINGS.filterList}
          onAttrChange={handleGridAttrChange}
          onRowsSelect={(rowIDList) => {}}
          // onRowEdit={(rowID) => {}}
          onRowClick={handleRowClick}
          onExport={() => {}}
          dateFormat={DEFAULT_DATE_FORMAT}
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
