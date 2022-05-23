import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import { useAppSelector, useAppDispatch } from '../hooks';
import { getPlantScoreList } from '../slices/plant';
import { PLANT_GRID_SETTINGS, DEFAULT_DATE_FORMAT } from '../utils/constants';

import ImageLoader from './ImageLoader';
import DashboardScore from './DashboardScore';
import DataGrid from './DataGrid';
import UserDateCell from './DataGrid/UserDataCell';

import plantsGridData from '../mock-data/plantsGridData.json';
import plantsGridFilterOptions from '../mock-data/plantsGridFilterOptions.json';

const PlantsDashboard = () => {
  const [isActive, setActive] = useState(true);
  const taskScoreList = useAppSelector((state) => state.plant.taskScoreList);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    // Update the document title using the browser API
    dispatch(getPlantScoreList());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggle = () => {
    setActive(!isActive);
  };

  const handleGridAttrChange = (val) => {
    console.log(val);
  };

  const handleRowClick = (rowItem) => {
    console.log(rowItem);
    navigate('/plant-update', { state: rowItem });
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
          totalRowCount={plantsGridData.totalRowCount}
          rowList={plantsGridData.rowList}
          filterOptionsMap={plantsGridFilterOptions.filterOptionsMap}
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
