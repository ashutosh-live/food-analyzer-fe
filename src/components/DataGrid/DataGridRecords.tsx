import { Link } from 'react-router-dom';

import ImageLoader from '../ImageLoader';
import { IMAGE_CATEGORY } from '../../utils/types';

const RecordsGrid = () => {
  return (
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
                  <label htmlFor="one"></label>
                </div>
              </td>
              <td>Hymenodium crinitus</td>
              <td>
                <Link to="#" className="btn-complete">
                  Completed
                </Link>
              </td>
              <td>
                <div className="userSec">
                  <span>
                    <ImageLoader
                      name="type_2.png"
                      category={IMAGE_CATEGORY.AVATAR256}
                    />
                  </span>
                  <label>Deepthi</label>
                </div>
              </td>
              <td>2022-01-25</td>
              <td>2022-04-25</td>
              <td>
                <div className="userSec">
                  <span>
                  <ImageLoader
                      name="type_4.png"
                      category={IMAGE_CATEGORY.AVATAR256}
                    />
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
                  <ImageLoader
                      name="type_3.png"
                      category={IMAGE_CATEGORY.AVATAR256}
                    />
                  </span>
                  <label>Deepthi</label>
                </div>
              </td>
              <td>2022-01-25</td>
              <td>2022-04-25</td>
              <td>
                <div className="userSec">
                  <span>
                  <ImageLoader
                      name="type_10.png"
                      category={IMAGE_CATEGORY.AVATAR256}
                    />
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
            <Link to="javascript:void(0)">Show More</Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default RecordsGrid;
