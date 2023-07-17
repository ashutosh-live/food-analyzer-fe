import { Link } from "react-router-dom";
import ImageLoader from "../ImageLoader";

const ReportsDashboard = () => {
  return (
    <div className="middle-wrapper report-container">
      <div className="container-fluid">
        <div className="row">
          <div className="main-title">
            <h1>Report Dashboard</h1>
          </div>
        </div>
        <div className="row">
          <div className="report-filter-list">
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
                <button className="btn-run">Run Report</button>
              </li>
            </ul>
            <div className="results-right-side">
              <ul className="rightOption">
                <li>
                  <Link className="downloadIcon" to="#">
                    <span>
                      <ImageLoader
                        className="imgFirst img-fluid"
                        name="download-icon.png"
                      />
                      <ImageLoader
                        className="imghover img-fluid"
                        name="download-icon-hover.png"
                      />
                    </span>
                    Download Report
                  </Link>
                </li>
                <li>
                  <Link to="#">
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
                  <Link to="#">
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
        </div>
        <div className="row">
          <div className="table-wrapper">
            <table className="table table-formating plant-dashboard-grid">
              <thead>
                <tr>
                  <th>
                    <button className="btnSmall">Select All</button>
                  </th>
                  <th>Character Count Onlines is and this end</th>
                  <th>Current status</th>
                  <th>Assigned to</th>
                  <th>Due date</th>
                  <th>Assigned at</th>
                  <th>Last updated by</th>
                  <th>Updated at</th>
                  <th>Character Count Onlines is and this end</th>
                  <th>Source database</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className="checkbox">
                      <input type="checkbox" name="" id="one" value="" />
                      <label htmlFor="one"></label>
                    </div>
                  </td>
                  <td>Character Count Onlines is and this end</td>
                  <td>
                    <Link to="#" className="btn-complete">
                      Completed
                    </Link>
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
                      <label htmlFor="one1"></label>
                    </div>
                  </td>
                  <td>Hymenodium crinitus</td>
                  <td>
                    <Link to="#" className="btn-pending">
                      Pending
                    </Link>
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
                  <Link to="#">2</Link>
                </li>
                <li>
                  <Link to="#">3</Link>
                </li>
                <li>
                  <Link to="#">4</Link>
                </li>
                <li>
                  <Link to="#">5</Link>
                </li>
              </ul>
              <div className="moreBtn">
                <Link to="#">Show More</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsDashboard;
