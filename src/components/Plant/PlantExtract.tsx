import { Link } from 'react-router-dom';
import Select from 'react-select';
import ImageLoader from '../ImageLoader';

interface PlantExtractProp {
  plantId: number | string;
}

const PlantExtract = ({ plantId }: PlantExtractProp) => {
  console.log(plantId);
  return (
    <div className="row">
      <div className="plantsParts-container">
        <div className="add-functionalities">
          <div className="small-title">
            <h2>Plant Extraction</h2>
            <Link to="javascript:void(0);" className="addBtn">
              <span>
                <ImageLoader className="imgFirst img-fluid" name="plus.svg" />
                <ImageLoader
                  className="imghover img-fluid"
                  name="plus-green.svg"
                />
              </span>
            </Link>
          </div>

          <div className="formListing-block">
            <div className="formSection-New">
              <ul className="formListing">
                <li>
                  <label htmlFor="plantPart">Plant Part</label>
                  <strong>
                    <Select name="plantPart" />
                  </strong>
                </li>

                <li>
                  <label htmlFor="source">Plant Form</label>
                  <strong>
                    <select name="source">
                      <option>Select</option>
                    </select>
                  </strong>
                </li>
                <li className="fullCol topAlign">
                  <label htmlFor="source-link">Preparation</label>
                  <strong>
                    <textarea></textarea>                    
                  </strong>
                </li>
              </ul>
            </div>
            <ul className="action-btn">
              <li>
                <Link to="javascript:void(0);">Cancel</Link>
              </li>
              <li>
                <Link to="javascript:void(0);" className="active">
                  Add Preparation
                </Link>
              </li>
            </ul>
          </div>

          {/* <DataGrid
            dataGridSettings={{
              ...PLANT_DETAIL_GRID_SETTINGS,
              limit: plantExtractions.length,
              showResult: false,
            }}
            gridData={{
              ...plantExtractions,
              totalResultCount: plantExtractions.length,
            }}
            onRowEdit={handleEditClick}
          /> */}
        </div>
      </div>
    </div>
  );
};
export default PlantExtract;
