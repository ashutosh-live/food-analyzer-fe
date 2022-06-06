
const PlantExtract = ({ plantId }: PlantExtractProp) => {
    console.log(plantId);
  return (
    <div className="row">
      <div className="plantsParts-container">
        <div className="add-functionalities">
          <div className="small-title">
            <h2>Plant Functionalities</h2>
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
          {showAddForm && (
            <div className="formListing-block">
              <div className="formSection-New">
                <ul className="formListing">
                  <li>
                    <label htmlFor="functionality">Extract Process</label>
                    <span>
                      <Select
                        name="functionality"
                      />
                    </span>
                  </li>
                  <li className="topAlign">
                    <label htmlFor="explanation">Explanation</label>
                    <span>
                      <textarea
                        name="explanation"
                        defaultValue={plantFunctionality.explanation.label}
                      ></textarea>
                    </span>
                  </li>
                  <li>
                    <label className="lineHeight" htmlFor="bio-active">
                      Bio Active
                      <br />
                      Component
                    </label>
                    <span>
                      <input
                        type="text"
                        name="bio-active"
                        defaultValue={
                          plantFunctionality.bioActiveCompounds.label
                        }
                      />
                    </span>
                  </li>
                </ul>
                <ul className="formListing">
                  <li>
                    <label htmlFor="source">Source</label>
                    <span>
                      <select name="source">
                        <option>Select</option>
                      </select>
                    </span>
                  </li>
                  <li>
                    <label htmlFor="source-link">Source link</label>
                    <span>
                      <input
                        type="text"
                        name="source-link"
                        defaultValue={plantFunctionality.sourceLink.label}
                      />
                    </span>
                  </li>
                  <li className="topAlign">
                    <label htmlFor="comment">Comment</label>
                    <span>
                      <textarea
                        name="comment"
                        defaultValue={plantFunctionality.comment.label || ''}
                      ></textarea>
                    </span>
                  </li>
                </ul>
              </div>
              <ul className="action-btn">
                <li>
                  <Link to="javascript:void(0);">Cancel</Link>
                </li>
                <li>
                  <Link to="javascript:void(0);" className="active">
                    Add Functionaliy
                  </Link>
                </li>
              </ul>
            </div>
          )}

          {/* <DataGrid
            dataGridSettings={{
              ...PLANT_DETAIL_GRID_SETTINGS,
              limit: plantFunctionalities.length,
              showResult: false,
            }}
            gridData={{
              ...plantFunctionalities,
              totalResultCount: plantFunctionalities.length,
            }}
            onRowEdit={handleEditClick}
          /> */}
        </div>
      </div>
    </div>
  );
};
export default PlantExtract;
