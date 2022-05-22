import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import Show from '../assets/show.svg';
import ShowGreen from '../assets/show-green.svg';

import { useAppSelector, useAppDispatch } from '../hooks';
import { getPlantScoreList } from '../slices/plant';
import { PLANT_GRID_SETTINGS } from '../utils/constants';

import DashboardScore from './DashboardScore';
import DataGrid from './DataGrid';

import plantsGridData from '../mock-data/plantsGridData.json';

const PlantsDashboard = () => {
  const [isActive, setActive] = useState(true);
  const taskScoreList = useAppSelector((state) => state.plant.taskScoreList);

  const dispatch = useAppDispatch();

  useEffect(() => {
    // Update the document title using the browser API
    dispatch(getPlantScoreList());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggle = () => {
    setActive(!isActive);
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
                    <img
                      className="imgFirst img-fluid"
                      src={Show}
                      alt=""
                      title=""
                    />
                    <img
                      className="imghover img-fluid"
                      src={ShowGreen}
                      alt=""
                      title=""
                    />
                  </span>
                </Link>
              </div>
            </div>
            {isActive && <DashboardScore taskScoreList={taskScoreList} />}
          </div>
        </div>
        <DataGrid
          headerMap={PLANT_GRID_SETTINGS.gridHeaderMap} // *
          headerList={plantsGridData.headerKeyList} // *
          totalRows={plantsGridData.totalRows} // *
          rowList={plantsGridData.rowList} // *
          filterOptionsMap={plantsGridData.filterOptionsMap} // opt
          page={plantsGridData.page} // opt, default=0
          limit={50} // opt, default = 50
          stylesMap={PLANT_GRID_SETTINGS.stylesMap} // opt
          filterList={PLANT_GRID_SETTINGS.filterList} // opt
          onAttrChange={() => {}} // opt, sort, search and filter handler (break in to in core component)
          onRowsSelect={(rowIDList) => {}} // opt
          onRowClick={(rowID) => {}} // opt
          // onRowEdit={(rowID) => {}} // opt
          onExport={() => {}} // opt
          dateFormat="MM-DD-YYYY" // opt
          customColumns={{
            assignedTo: () => <div></div>,
          }} // opt
        />
      </div>
    </section>
  );
};

export default PlantsDashboard;
