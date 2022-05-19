import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import Show from '../assets/show.svg';
import ShowGreen from '../assets/show-green.svg';
import SearchIcon from '../assets/search-icon.svg';
import Filter from '../assets/Filter.svg';
import FilterGreen from '../assets/Filter-green.svg';
import UploadSVG from '../assets/upload.svg';
import UploadGreenSVG from '../assets/upload-green.svg';
import LeftArrowDeActivateSVG from '../assets/left-arrow-deactive.svg';
import LeftArrowActivateSVG from '../assets/left-arrow-active.svg';
import RightArrowDeActivateSVG from '../assets/right-arrow-deactive.svg';
import RightArrowActivateSVG from '../assets/right-arrow-active.svg';

import DashboardScore from './DashboardScore';
import RecordsGrid from './RecordsGrid';
import DashboardFilters from './DashboardFilters';

import { useAppSelector, useAppDispatch } from '../hooks';
import { getAdditiveScoreList } from '../slices/additive';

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
            <div className="filterContainer">
              <div className="filterSection">
                <div className="main-search">
                  <input type="text" placeholder="Search" />
                  <button>
                    <img
                      className="imgFirst img-fluid"
                      src={SearchIcon}
                      alt=""
                      title=""
                    />
                  </button>
                </div>
                <div className="filterBtn">
                  <button onClick={handleToggleFilter}>
                    <span>
                      <img className="imgFirst" src={Filter} alt="" title="" />
                      <img
                        className="imghover"
                        src={FilterGreen}
                        alt=""
                        title=""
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
                        <img
                          className="imgFirst img-fluid"
                          src={UploadSVG}
                          alt=""
                          title=""
                        />
                        <img
                          className="imghover img-fluid"
                          src={UploadGreenSVG}
                          alt=""
                          title=""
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
                        <img
                          className="imgFirst img-fluid"
                          src={LeftArrowDeActivateSVG}
                          alt=""
                          title=""
                        />
                        <img
                          className="imghover img-fluid"
                          src={LeftArrowActivateSVG}
                          alt=""
                          title=""
                        />
                      </span>
                    </Link>
                    <span>1-50 results</span>
                    <Link to="" className="">
                      <span>
                        <img
                          className="imgFirst img-fluid"
                          src={RightArrowDeActivateSVG}
                          alt=""
                          title=""
                        />
                        <img
                          className="imghover img-fluid"
                          src={RightArrowActivateSVG}
                          alt=""
                          title=""
                        />
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            {isFilterActive && <DashboardFilters />}
          </div>
        </div>
        <RecordsGrid />
      </div>
    </section>
  );
};

export default AdditivesDashboard;
