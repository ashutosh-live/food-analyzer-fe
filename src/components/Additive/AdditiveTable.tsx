import { Link } from 'react-router-dom';
import ImageLoader from '../ImageLoader';

const AdditiveTable = () => {
  return (
    <div className="row">
      <div className="additivesContanier plantsParts-container"></div>
      <div className="table-wrapper">
        <table className="table table-formating tableBulk-upload">
          <thead>
            <tr>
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
              <td>Hymenodium crinitus</td>
              <td>
                <Link to="javascript:void(0);" className="btn-complete">
                  Completed
                </Link>
              </td>
              <td>
                <div className="userSec">
                  <span>
                    <ImageLoader name="profile-big.jpg" />
                  </span>
                  <label htmlFor="name">Deepthi</label>
                </div>
              </td>
              <td>2022-01-25</td>
              <td>2022-04-25</td>
              <td>
                <div className="userSec">
                  <span>
                    <ImageLoader name="profile-big.jpg" />
                  </span>
                  <label htmlFor="name">Deepthi</label>
                </div>
              </td>
              <td>2022-04-07</td>
              <td>Please start plants research</td>
              <td>Plants Usfda</td>
            </tr>
            <tr>
              <td>Hymenodium crinitus</td>
              <td>
                <Link to="javascript:void(0);" className="btn-pending">
                  Pending
                </Link>
              </td>
              <td>
                <div className="userSec">
                  <span>
                    <ImageLoader name="profile-big.jpg" />
                  </span>
                  <label htmlFor="name">Deepthi</label>
                </div>
              </td>
              <td>2022-01-25</td>
              <td>2022-04-25</td>
              <td>
                <div className="userSec">
                  <span>
                    <ImageLoader name="profile-big.jpg" />
                  </span>
                  <label htmlFor="name">Deepthi</label>
                </div>
              </td>
              <td>2022-04-07</td>
              <td>Please start plants research</td>
              <td>Plants Usfda</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default AdditiveTable;
