import { useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardCount from './DashboardCount';

const AdditivesDashboard = () => {
  const [isActive, setActive] = useState(true);
  const handleToggle = () => {
    setActive(!isActive);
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
                    <svg
                      width="24px"
                      height="24px"
                      viewBox="0 0 24 24"
                      version="1.1"
                      xmlns="http://www.w3.org/2000/svg"
                      xmlnsXlink="http://www.w3.org/1999/xlink"
                    >
                      <g
                        id="5-May"
                        stroke="none"
                        strokeWidth="1"
                        fill="none"
                        fillRule="evenodd"
                        strokeDasharray="0,0"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <g
                          id="Plant-Dashboard-1.1-wider"
                          transform="translate(-1381.000000, -168.000000)"
                          stroke="#6F767E"
                          strokeWidth="1.8"
                        >
                          <g
                            id="Group"
                            transform="translate(1382.000000, 169.000000)"
                          >
                            <g
                              transform="translate(6.000000, 6.000000)"
                              id="Vector"
                            >
                              <path
                                d="M8,10 L8,5 L8,10 Z"
                                transform="translate(8.500000, 7.500000) rotate(-180.000000) translate(-8.500000, -7.500000) "
                              ></path>
                              <path
                                d="M4,10 L4,3 L4,10 Z"
                                transform="translate(4.500000, 6.500000) rotate(-180.000000) translate(-4.500000, -6.500000) "
                              ></path>
                              <path
                                d="M0,10 L0,0 L0,10 Z"
                                transform="translate(0.500000, 5.000000) rotate(-180.000000) translate(-0.500000, -5.000000) "
                              ></path>
                            </g>
                            <path
                              d="M18.3353153,22 C20.3580297,22 22,20.3589191 22,18.3372974 L22,3.66270261 C22,1.64108093 20.3580297,0 18.3353153,0 L3.6646847,0 C1.64197027,0 0,1.64108093 0,3.66270261 L0,18.3254052 C0,20.3589188 1.64197027,22 3.6646847,22 L18.3353153,22 Z"
                              id="Vector"
                              fillRule="nonzero"
                            ></path>
                          </g>
                        </g>
                      </g>
                    </svg>
                  </span>
                </Link>
              </div>
            </div>
            {isActive ? <DashboardCount /> : ''}
            <div className="filterContainer">
              <div className="filterSection">
                <div className="main-search">
                  <input type="text" placeholder="Search" />
                  <button>
                    <svg
                      width="17px"
                      height="17px"
                      viewBox="0 0 17 17"
                      version="1.1"
                      xmlns="http://www.w3.org/2000/svg"
                      xmlnsXlink="http://www.w3.org/1999/xlink"
                    >
                      <g
                        id="5-May"
                        stroke="none"
                        strokeWidth="1"
                        fill="none"
                        fillRule="evenodd"
                      >
                        <g
                          id="Plant-Dashboard-1.1-wider"
                          transform="translate(-325.000000, -387.000000)"
                        >
                          <g
                            id="Group-3"
                            transform="translate(35.000000, 372.000000)"
                          >
                            <g
                              id="Search-(Normal)"
                              transform="translate(290.000000, 15.000000)"
                            >
                              <path
                                d="M17,0 L17,17 L0,17 L0,0 L17,0 Z"
                                id="Vector"
                              ></path>
                              <g
                                id="Group"
                                transform="translate(1.947917, 1.947917)"
                                stroke="#FFFFFF"
                                strokeDasharray="0,0"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2.05"
                              >
                                <path
                                  d="M0,5.82250086 C0,2.60666756 2.60666756,0 5.82250086,0 C9.03833417,0 11.6450017,2.60666756 11.6450017,5.82250086 C11.6450017,9.03833417 9.03833417,11.6450017 5.82250086,11.6450017 C2.60666756,11.6450017 0,9.03833417 0,5.82250086 Z"
                                  id="Vector"
                                  fillRule="nonzero"
                                ></path>
                                <line
                                  x1="13.1041667"
                                  y1="13.1041667"
                                  x2="10.192927"
                                  y2="10.1929162"
                                  id="Vector"
                                ></line>
                              </g>
                            </g>
                          </g>
                        </g>
                      </g>
                    </svg>
                  </button>
                </div>
                <div className="filterBtn">
                  <button>
                    <svg
                      width="24px"
                      height="24px"
                      viewBox="0 0 24 24"
                      version="1.1"
                      xmlns="http://www.w3.org/2000/svg"
                      xmlnsXlink="http://www.w3.org/1999/xlink"
                    >
                      <g
                        id="5-May"
                        stroke="none"
                        strokeWidth="1"
                        fill="none"
                        fillRule="evenodd"
                      >
                        <g
                          id="Plant-Dashboard-1.1-wider"
                          transform="translate(-389.000000, -384.000000)"
                        >
                          <g
                            id="Group-3"
                            transform="translate(35.000000, 372.000000)"
                          >
                            <g
                              id="Group-6"
                              transform="translate(338.000000, 0.000000)"
                            >
                              <g
                                id="Group-4"
                                transform="translate(16.000000, 9.000000)"
                              >
                                <g
                                  id="Filter"
                                  transform="translate(0.000000, 3.000000)"
                                >
                                  <path
                                    d="M24,0 L24,24 L0,24 L0,0 L24,0 Z"
                                    id="Vector"
                                  ></path>
                                  <g
                                    id="filterIcon"
                                    transform="translate(2.750000, 3.540001)"
                                    stroke="#6C7789"
                                    strokeDasharray="0,0"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="1.5"
                                  >
                                    <g id="Vector">
                                      <path d="M3.52999878,6.84000015 C1.58043361,6.84000015 0,5.30881393 0,3.42000008 C0,1.53118622 1.58043361,0 3.52999878,0 C5.47956395,0 7.05999756,1.53118622 7.05999756,3.42000008 C7.05999756,5.30881393 5.47956395,6.84000015 3.52999878,6.84000015 Z"></path>
                                      <line
                                        x1="18.5"
                                        y1="3.41999817"
                                        x2="7.05999756"
                                        y2="3.41999817"
                                      ></line>
                                    </g>
                                    <g
                                      transform="translate(0.000000, 10.080002)"
                                      id="Vector"
                                    >
                                      <path d="M14.9700012,6.8399992 C13.020436,6.8399992 11.4400024,5.30881488 11.4400024,3.42000103 C11.4400024,1.53118718 13.020436,0 14.9700012,0 C16.9195664,0 18.5,1.53118718 18.5,3.42000103 C18.5,5.30881488 16.9195664,6.8399992 14.9700012,6.8399992 Z"></path>
                                      <line
                                        x1="0"
                                        y1="3.41999817"
                                        x2="11.4400024"
                                        y2="3.41999817"
                                      ></line>
                                    </g>
                                  </g>
                                </g>
                              </g>
                            </g>
                          </g>
                        </g>
                      </g>
                    </svg>
                    <span>Filters</span>
                  </button>
                </div>
                <div className="totalResults">
                  <span>136112 Results</span>
                </div>
              </div>
              <div className="results-right-side">
                <ul className="rightOption">
                  <li>
                    <a className="downloadIcon" href="javascript:void(0);">
                      <svg
                        width="19px"
                        height="19px"
                        viewBox="0 0 19 19"
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        xmlnsXlink="http://www.w3.org/1999/xlink"
                      >
                        <g
                          id="5-May"
                          stroke="none"
                          strokeWidth="1"
                          fill="none"
                          fillRule="evenodd"
                          strokeDasharray="0,0"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <g
                            id="Plantwider"
                            transform="translate(-1219.000000, -388.000000)"
                            stroke="#6C7789"
                            strokeWidth="2"
                          >
                            <g
                              id="Group-10"
                              transform="translate(1204.000000, 374.000000)"
                            >
                              <g
                                id="Group"
                                transform="translate(16.000000, 15.000000)"
                              >
                                <g
                                  transform="translate(5.669742, 0.000000)"
                                  id="Vector"
                                >
                                  <line
                                    x1="2.83025793"
                                    y1="0"
                                    x2="2.83025793"
                                    y2="7.56679175"
                                  ></line>
                                  <line
                                    x1="0"
                                    y1="2.85018412"
                                    x2="2.83025793"
                                    y2="0.00918910767"
                                  ></line>
                                  <line
                                    x1="5.66051586"
                                    y1="2.85018412"
                                    x2="2.83025793"
                                    y2="0.00918910767"
                                  ></line>
                                </g>
                                <line
                                  x1="7.55351464"
                                  y1="13.230393"
                                  x2="9.44648536"
                                  y2="13.230393"
                                  id="Vector"
                                ></line>
                                <path
                                  d="M11.3486543,9.44240437 L13.2232567,9.44240437 C15.3092026,9.44240437 17,11.1341265 17,13.2212004 C17,15.3082743 15.3092026,17 13.2232567,17 L3.7767433,17 C1.69079737,17 0,15.3082743 0,13.2212004 C0,11.1341265 1.69079737,9.44240437 3.7767433,9.44240437 L5.67891219,9.44240437"
                                  id="Vector"
                                  fillRule="nonzero"
                                ></path>
                              </g>
                            </g>
                          </g>
                        </g>
                      </svg>
                    </a>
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
                                        <a href="#">
                                          <div className="dropText">
                                            Choose File
                                          </div>
                                        </a>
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
                    <a href="javascript:void(0);">
                      <svg
                        width="24px"
                        height="24px"
                        viewBox="0 0 24 24"
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        xmlnsXlink="http://www.w3.org/1999/xlink"
                      >
                        <g
                          id="5-May"
                          stroke="none"
                          strokeWidth="1"
                          fill="none"
                          fillRule="evenodd"
                          opacity="0.5"
                        >
                          <g
                            id="Plant-Dashboard-1.1-wider"
                            transform="translate(-1267.000000, -388.000000)"
                            stroke="#6C7789"
                          >
                            <g
                              id="Group-3"
                              transform="translate(35.000000, 372.000000)"
                            >
                              <g
                                id="Group-12"
                                transform="translate(465.000000, 11.000000)"
                              >
                                <g
                                  id="Group-11"
                                  transform="translate(767.000000, 5.000000)"
                                >
                                  <path
                                    d="M16,10 L12,14 L8,10"
                                    id="Arrow-Down-Copy"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeDasharray="0,0"
                                    fillRule="nonzero"
                                    transform="translate(12.000000, 12.000000) scale(-1, 1) rotate(-90.000000) translate(-12.000000, -12.000000) "
                                  ></path>
                                  <circle
                                    id="Oval-Copy-6"
                                    cx="12"
                                    cy="12"
                                    r="11.5"
                                  ></circle>
                                </g>
                              </g>
                            </g>
                          </g>
                        </g>
                      </svg>
                    </a>
                    <span>1-50 results</span>
                    <a href="javascript:void(0);">
                      <svg
                        width="24px"
                        height="24px"
                        viewBox="0 0 24 24"
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        xmlnsXlink="http://www.w3.org/1999/xlink"
                      >
                        <g
                          id="5-May"
                          stroke="none"
                          strokeWidth="1"
                          fill="none"
                          fillRule="evenodd"
                        >
                          <g
                            id="Plant-Dashboard-1.1-wider"
                            transform="translate(-1380.000000, -388.000000)"
                          >
                            <g
                              id="Group-3"
                              transform="translate(35.000000, 372.000000)"
                            >
                              <g
                                id="Group-12"
                                transform="translate(465.000000, 11.000000)"
                              >
                                <g
                                  id="Group-12-Copy-2"
                                  transform="translate(767.000000, 5.000000)"
                                >
                                  <g
                                    id="Group-15"
                                    transform="translate(113.000000, 0.000000)"
                                  >
                                    <circle
                                      id="Oval"
                                      fill="#6C7789"
                                      cx="12"
                                      cy="12"
                                      r="12"
                                    ></circle>
                                    <path
                                      d="M16,10 L12,14 L8,10"
                                      id="Arrow-Down"
                                      stroke="#FFFFFF"
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeDasharray="0,0"
                                      fillRule="nonzero"
                                      transform="translate(12.000000, 12.000000) rotate(-90.000000) translate(-12.000000, -12.000000) "
                                    ></path>
                                  </g>
                                </g>
                              </g>
                            </g>
                          </g>
                        </g>
                      </svg>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="filter-listing">
              <ul className="filterType">
                <li>
                  <label>Status</label>
                  <select>
                    <option>Select</option>
                  </select>
                </li>
                <li>
                  <label>Last updated by</label>
                  <select>
                    <option>Select</option>
                  </select>
                </li>
                <li>
                  <label>Assigned from:</label>
                  <select>
                    <option>Select</option>
                  </select>
                </li>
                <li>
                  <label>Assigned to:</label>
                  <select>
                    <option>Select</option>
                  </select>
                </li>
                <li className="bigCol">
                  <label>Due date:</label>
                  <input type="text" name="" placeholder="From date" />
                  <input type="text" name="" placeholder="To date" />
                </li>
                <li>
                  <label>Source</label>
                  <select>
                    <option>Select</option>
                  </select>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="table-wrapper">
            <table className="table table-formating">
              <thead>
                <tr>
                  <th>
                    <button className="btnSmall">Select All</button>
                  </th>
                  <th>Scientific name</th>
                  <th>Current status</th>
                  <th>Assigned to</th>
                  <th>Due date</th>
                  <th>Assigned at</th>
                  <th>Last updated by</th>
                  <th>Updated at</th>
                  <th>Current comment</th>
                  <th>Source database</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className="checkbox">
                      <input type="checkbox" name="" id="one" value="" />
                      <label for="one"></label>
                    </div>
                  </td>
                  <td>Hymenodium crinitus</td>
                  <td>
                    <a href="#" className="btn-complete">
                      Completed
                    </a>
                  </td>
                  <td>
                    <div className="userSec">
                      <span>
                        <img src="img/profile-big.jpg" alt="" title="" />
                      </span>
                      <label>Deepthi</label>
                    </div>
                  </td>
                  <td>2022-01-25</td>
                  <td>2022-04-25</td>
                  <td>
                    <div className="userSec">
                      <span>
                        <img src="img/profile-big.jpg" alt="" title="" />
                      </span>
                      <label>Deepthi</label>
                    </div>
                  </td>
                  <td>2022-04-07</td>
                  <td>Please start plants research</td>
                  <td>Plants Usfda</td>
                </tr>
                <tr>
                  <td>
                    <div className="checkbox">
                      <input type="checkbox" name="" id="one1" value="" />
                      <label for="one1"></label>
                    </div>
                  </td>
                  <td>Hymenodium crinitus</td>
                  <td>
                    <a href="#" className="btn-pending">
                      Pending
                    </a>
                  </td>
                  <td>
                    <div className="userSec">
                      <span>
                        <img src="img/profile-big.jpg" alt="" title="" />
                      </span>
                      <label>Deepthi</label>
                    </div>
                  </td>
                  <td>2022-01-25</td>
                  <td>2022-04-25</td>
                  <td>
                    <div className="userSec">
                      <span>
                        <img src="img/profile-big.jpg" alt="" title="" />
                      </span>
                      <label>Deepthi</label>
                    </div>
                  </td>
                  <td>2022-04-07</td>
                  <td>Please start plants research</td>
                  <td>Plants Usfda</td>
                </tr>
              </tbody>
            </table>
            <div className="pagination-section">
              <ul className="pagination">
                <li className="active">
                  <span>1</span>
                </li>
                <li>
                  <a href="#">2</a>
                </li>
                <li>
                  <a href="#">3</a>
                </li>
                <li>
                  <a href="#">4</a>
                </li>
                <li>
                  <a href="#">5</a>
                </li>
              </ul>
              <div className="moreBtn">
                <a href="javascript:void(0)">Show More</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdditivesDashboard;
