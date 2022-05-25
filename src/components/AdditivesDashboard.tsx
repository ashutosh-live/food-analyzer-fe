import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import DashboardScore from './DashboardScore';
// import RecordsGrid from './DataGrid/RecordsGrid';

import { useAppSelector, useAppDispatch } from '../hooks';
import { getAdditiveScoreList } from '../slices/additive';
import ImageLoader from './ImageLoader';

const AdditivesDashboard = () => {
  const [isActive, setActive] = useState(true);
  const taskScoreList = useAppSelector((state) => state.additive.taskScoreList);

  const dispatch = useAppDispatch();

  useEffect(() => {
    // Update the document title using the browser API
    dispatch(getAdditiveScoreList());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggle = () => {
    setActive(!isActive);
  };

  const [isFilterActive, setFilterActive] = useState(true);
  const handleToggleFilter = () => {
    setFilterActive(!isFilterActive);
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
            <div className="filterContainer">
              <div className="filterSection">
                <div className="main-search">
                  <input type="text" placeholder="Search" />
                  <button>
                    <ImageLoader
                      className="imgFirst img-fluid"
                      name="search-icon.svg"
                    />
                  </button>
                </div>
                <div className="filterBtn">
                  <button onClick={handleToggleFilter}>
                    <span>
                      <ImageLoader className="imgFirst" name="Filter.svg" />
                      <ImageLoader
                        className="imghover"
                        name="Filter-green.svg"
                      />
                    </span>
                    <label>Filters</label>
                  </button>
                </div>
                <div className="totalResults">
                  <span>136112 Results</span>
                </div>
              </div>
              <div className="results-right-side">
                <ul className="rightOption">
                  <li>
                    <Link className="downloadIcon" to="javascript:void(0);">
                      <span>
                        <ImageLoader
                          className="imgFirst img-fluid"
                          name="upload.svg"
                        />
                        <ImageLoader
                          className="imghover img-fluid"
                          name="upload-green.svg"
                        />
                      </span>
                    </Link>
                    <ol className="user-image-timeline">
                      <li className="centering-line"></li>
                      <li className="item-timeline">
                        <div className="inner-content">
                          <div className="imageDropper">
                            <div className="dragDrop-img">
                              <div className="drop-uploadSec">
                                <div className="drop-uploadBtn-Sec">
                                  <ul>
                                    <li>
                                      <div className="imageDropperNew">
                                        <Link to="#">
                                          <div className="dropText">
                                            Choose File
                                          </div>
                                        </Link>
                                        <input
                                          accept="image/*"
                                          type="file"
                                          style={{ display: 'none' }}
                                        />
                                      </div>
                                    </li>
                                  </ul>
                                </div>
                                <div className="divider">
                                  <span>or</span>
                                </div>
                                <div className="drop-uploadText">
                                  Drag and drop
                                  <br /> your CSV file here.
                                </div>
                              </div>
                            </div>
                            <input
                              accept="image/*"
                              type="file"
                              style={{ display: 'none' }}
                            />
                          </div>
                        </div>
                      </li>
                    </ol>
                  </li>
                  <li>
                    <Link to="" className="">
                      <span>
                        <ImageLoader
                          className="imgFirst img-fluid"
                          name="left-arrow-deactive.svg"
                        />
                        <ImageLoader
                          className="imghover img-fluid"
                          name="left-arrow-active.svg"
                        />
                      </span>
                    </Link>
                    <span>1-50 results</span>
                    <Link to="" className="">
                      <span>
                        <ImageLoader
                          className="imgFirst img-fluid"
                          name="right-arrow-deactive.svg"
                        />
                        <ImageLoader
                          className="imghover img-fluid"
                          name="right-arrow-active.svg"
                        />
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            {isFilterActive && <div />}
          </div>
        </div>
        {/* <RecordsGrid /> */}
      </div>
    </section>
  );
};

export default AdditivesDashboard;
