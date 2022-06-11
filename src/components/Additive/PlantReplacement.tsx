import { Link } from 'react-router-dom';
import ImageLoader from '../ImageLoader';

const PlantReplacement = () => {
  return (
    <div className="row">
      <div className="additivesContanier plantsParts-container">
        <div className="plantReplacement-Block">
          <div className="filterSection">
            <h2>Plant Replacements</h2>
            <div className="main-search">
              <input type="text" placeholder="Search" />
              <button>
                <ImageLoader name="search-icon.svg" className="imgFirst" />
              </button>
              <ul className="filterDropdown">
                <li>
                  <Link to="javascript:void(0);">Suggestion one</Link>
                </li>
                <li>
                  <Link to="javascript:void(0);">Suggestion one</Link>
                </li>
                <li>
                  <Link to="javascript:void(0);">Suggestion one</Link>
                </li>
              </ul>
            </div>
            <div className="categorySelect">
              <select>
                <option>Food Category</option>
              </select>
            </div>
          </div>
        </div>
        <div className="plantsTabs-container">
          <div className="table-wrapper">
            <div className="table-title">
              <h3>Grape Functionalities</h3>
              <div className="rightbtn-Section">
                <ul className="action-btn">
                  <li>
                    <Link to="javascript:void(0);">Cancel</Link>
                  </li>
                  <li>
                    <Link to="javascript:void(0);" className="active">
                      Add Replacement
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <table className="table table-formating tableSmall">
              <thead>
                <tr>
                  <th>Functionality</th>
                  <th>Plant Part</th>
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
                  <td>Leaf</td>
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
                    Edit
                  </td>
                </tr>
                <tr>
                  <td>Antioxidant</td>
                  <td>Leaf</td>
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
          <div className="plantsListing-block">
            <div className="block-Section">
              <h3>Plant Part</h3>
              <ul className="plantsListing">
                <li>
                  <Link to="javascript:void(0);">Fruit</Link>
                </li>
                <li>
                  <Link to="javascript:void(0);" className="active">
                    Leaf
                  </Link>
                </li>
                <li>
                  <Link to="javascript:void(0);">Stem</Link>
                </li>
                <li>
                  <Link to="javascript:void(0);">Roots</Link>
                </li>
                <li>
                  <Link to="javascript:void(0);">Seeds</Link>
                </li>
              </ul>
            </div>
            <ul className="plantsTabs">
              <nav>
                <div className="nav nav-tabs" id="nav-tab" role="tablist">
                  <button
                    className="nav-link"
                    id="nav-physicoChemical-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#nav-physicoChemical"
                    type="button"
                    role="tab"
                    aria-controls="nav-home"
                    aria-selected="true"
                  >
                    PhysicoChemical
                    <br />& Mechanical Properties
                  </button>
                  <button
                    className="nav-link active"
                    id="nav-organoleptic-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#nav-organoleptic"
                    type="button"
                    role="tab"
                    aria-controls="nav-profile"
                    aria-selected="false"
                  >
                    Organoleptic/Sensory
                  </button>
                  <button
                    className="nav-link"
                    id="nav-nutrional-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#nav-nutrional"
                    type="button"
                    role="tab"
                    aria-controls="nav-contact"
                    aria-selected="false"
                  >
                    Nutrional
                    <br />
                    Information
                  </button>
                  <button
                    className="nav-link"
                    id="nav-toxicology-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#nav-toxicology"
                    type="button"
                    role="tab"
                    aria-controls="nav-contact"
                    aria-selected="false"
                  >
                    Toxicology
                  </button>
                  <button
                    className="nav-link"
                    id="nav-sustainability-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#nav-sustainability"
                    type="button"
                    role="tab"
                    aria-controls="nav-contact"
                    aria-selected="false"
                  >
                    Sustainability
                  </button>
                  <button
                    className="nav-link"
                    id="nav-ayurveda-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#nav-ayurveda"
                    type="button"
                    role="tab"
                    aria-controls="nav-contact"
                    aria-selected="false"
                  >
                    Ayurveda
                  </button>
                  <button
                    className="nav-link"
                    id="nav-Comment-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#nav-Comment"
                    type="button"
                    role="tab"
                    aria-controls="nav-contact"
                    aria-selected="false"
                  >
                    Comment
                  </button>
                </div>
              </nav>
              <div className="tab-content" id="nav-tabContent">
                <div
                  className="tab-pane fade"
                  id="nav-physicoChemical"
                  role="tabpanel"
                  aria-labelledby="nav-physicoChemical-tab"
                >
                  1
                </div>
                <div
                  className="tab-pane fade show active"
                  id="nav-organoleptic"
                  role="tabpanel"
                  aria-labelledby="nav-organoleptic-tab"
                >
                  <div className="tabsDetail-container">
                    <ul className="tabsListing">
                      <li>
                        <label htmlFor="shapeSize">Form / Shape & Size</label>
                        <textarea name="shapeSize"></textarea>
                      </li>
                      <li>
                        <label htmlFor="texture">Texture</label>
                        <textarea name="texture"></textarea>
                      </li>
                      <li>
                        <label htmlFor="smell">Smell</label>
                        <textarea name="smell"></textarea>
                      </li>
                      <li>
                        <label htmlFor="pagination">Juiciness</label>
                        <ol className="pagination">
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
                        </ol>
                      </li>
                      <li>
                        <label htmlFor="pagination">Juiciness</label>
                        <ol className="pagination">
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
                        </ol>
                      </li>
                      <li>
                        <label htmlFor="pagination">Juiciness</label>
                        <ol className="pagination">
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
                        </ol>
                      </li>
                    </ul>
                    <ul className="tabsListing">
                      <li>
                        <label htmlFor="taste">
                          Taste, including Purge & Trap
                        </label>
                        <textarea name="taste"></textarea>
                      </li>
                      <li>
                        <label htmlFor="plasticity">Plasticity</label>
                        <textarea name="plasticity"></textarea>
                      </li>
                      <li>
                        <label htmlFor="sound">Sound</label>
                        <textarea name="sound"></textarea>
                      </li>
                      <li>
                        <label htmlFor="colorAppearance">
                          Color and Appearance
                        </label>
                        <textarea
                          name="colorAppearance"
                          className="longInput"
                        ></textarea>
                      </li>
                    </ul>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="nav-nutrional"
                  role="tabpanel"
                  aria-labelledby="nav-nutrional-tab"
                >
                  3
                </div>
                <div
                  className="tab-pane fade"
                  id="nav-toxicology"
                  role="tabpanel"
                  aria-labelledby="nav-toxicology-tab"
                >
                  4
                </div>
                <div
                  className="tab-pane fade"
                  id="nav-sustainability"
                  role="tabpanel"
                  aria-labelledby="nav-sustainability-tab"
                >
                  5
                </div>
                <div
                  className="tab-pane fade"
                  id="nav-ayurveda"
                  role="tabpanel"
                  aria-labelledby="nav-ayurveda-tab"
                >
                  6
                </div>
                <div
                  className="tab-pane fade"
                  id="nav-Comment"
                  role="tabpanel"
                  aria-labelledby="nav-Comment-tab"
                >
                  7
                </div>
                <div className="rightbtn-Section">
                  <ul className="action-btn">
                    <li>
                      <Link to="#">Cancel</Link>
                    </li>
                    <li>
                      <Link to="#" className="active">
                        Add Replacement
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantReplacement;
