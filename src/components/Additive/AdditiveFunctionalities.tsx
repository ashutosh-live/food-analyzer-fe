import { Link } from 'react-router-dom';
import ImageLoader from '../ImageLoader';

const AdditiveFunctionalities = () => {
  return (
    <div className="row">
      <div className="additivesContanier plantsParts-container">
        <div className="add-functionalities">
          <div className="small-title">
            <h2>Additives Functionalities</h2>
            <Link to="#" className="addBtn">
              <span>
                <ImageLoader className="imgFirst img-fluid" name="plus.svg" />
                <ImageLoader
                  className="imghover img-fluid"
                  name="plus-green.svg"
                />
              </span>
            </Link>
          </div>
          <div className="table-wrapper">
            <table className="table table-formating tableBulk-upload">
              <thead>
                <tr>
                  <th>Functionality</th>
                  <th>Explanation</th>
                  <th>Bio Active Component</th>
                  <th>Source</th>
                  <th>Source Link</th>
                  <th>Comment</th>
                  <th>&nbsp;</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Antioxidant</td>
                  <td>They have found use…</td>
                  <td>Lycopodium Alkaloic…</td>
                  <td>
                    <Link to="javascript:void(0);">https://link.springet…</Link>
                  </td>
                  <td>
                    <Link to="javascript:void(0);">https://link.springet…</Link>
                  </td>
                  <td>Cannont find into about…</td>
                  <td>
                    <Link to="javascript:void(0);" className="btnSmall">
                      Edit
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td>Antioxidant</td>
                  <td>They have found use…</td>
                  <td>Lycopodium Alkaloic…</td>
                  <td>
                    <Link to="javascript:void(0);">https://link.springet…</Link>
                  </td>
                  <td>
                    <Link to="javascript:void(0);">https://link.springet…</Link>
                  </td>
                  <td>Cannont find into about…</td>
                  <td>
                    <Link to="javascript:void(0);" className="btnSmall">
                      Edit
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdditiveFunctionalities;
