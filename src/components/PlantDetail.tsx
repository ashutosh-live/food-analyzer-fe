import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks';
import {
  getPlantData,
  getPlantFunctionalities,
  savePlantData,
} from '../slices/plantDetail';
import { PLANT_FUNCTIONALITIES_GRID_SETTINGS } from '../utils/constants';
import DataGrid from './DataGrid';

import ImageLoader from './ImageLoader';

const PlantDetail = () => {
  const { plantId } = useParams();
  const dispatch = useAppDispatch();

  const { plantsData, plantFunctionalities } = useAppSelector(
    (state) => state.plantDetail
  );

  const [addFunctionality, setAddFunctionality] = useState(false);
  const [plantsFormData, setPlantsFormData] = useState({ ...plantsData });

  useEffect(() => {
    const plantIdNum = +(plantId || 0);

    dispatch(getPlantData(plantIdNum));
    dispatch(getPlantFunctionalities(plantIdNum));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);

  const handleToggle = () => {
    setAddFunctionality(!addFunctionality);
  };

  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setPlantsFormData({
      ...plantsFormData,
      [event.currentTarget.name]: event.currentTarget.value,
    });
  };

  const saveRecord = () => {
    dispatch(savePlantData(plantsFormData));
  };

  if (!plantsData || !plantsData.commonName) return <div />;

  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <div className="row">
          <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
            <ul className="breadcrumb-div">
              <li>
                <Link to="/">
                  <ImageLoader
                    className="imgFirst img-fluid"
                    name="home.svg"
                    alt=""
                    title=""
                  />
                </Link>
              </li>
              <li>{plantsData.commonName || ''}</li>
            </ul>
          </div>
          <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
            <div className="main-title">
              <h1>{plantsData.commonName || ''}</h1>
              <div className="rightPanel">
                <ul className="action-btn">
                  <li>
                    <Link to="javascript:void(0);">Mark complete</Link>
                  </li>
                  <li>
                    <Link to="#" className="active" onClick={saveRecord}>
                      Save record
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="dashboard-form-container">
            <div className="plantsForm">
              <ul className="plantsSection colSmall">
                <li className="topAlign">
                  <label htmlFor="plus">Plant photo</label>
                  <span>
                    <div className="galleryView">
                      <Link to="javascript:void(0);" className="addBtn">
                        <span>
                          <ImageLoader
                            className="imgFirst img-fluid"
                            name="plus.svg"
                            alt=""
                            title=""
                          />
                          <ImageLoader
                            className="imghover img-fluid"
                            name="plus-green.svg"
                            alt=""
                            title=""
                          />
                        </span>
                      </Link>
                      <div className="plants-bigPhoto">
                        <ImageLoader name="slider-1.jpg" />
                      </div>
                      <div className="plants-thumbnail">
                        <span>
                          <ImageLoader name="slider-2.jpg" />
                        </span>
                        <span>
                          <ImageLoader name="slider-3.jpg" />
                        </span>
                        <span>
                          <ImageLoader name="slider-4.jpg" />
                        </span>
                      </div>
                    </div>
                  </span>
                </li>
                <li>
                  <label htmlFor="commonName">Common name</label>
                  <span>
                    <input
                      type="text"
                      name="commonName"
                      value={plantsFormData.commonName || ''}
                      onChange={handleFormChange}
                    />
                  </span>
                </li>
                <li>
                  <label htmlFor="family">Family</label>
                  <span>
                    <input
                      type="text"
                      name="family"
                      defaultValue={plantsFormData.family || ''}
                      onChange={handleFormChange}
                    />
                  </span>
                </li>
                <li>
                  <label htmlFor="rating-img">Editable rating</label>
                  <span>
                    <ImageLoader name="rating-img.png" />
                  </span>
                </li>
                <li>
                  <label htmlFor="edibleUse">Editable uses</label>
                  <span>
                    <input
                      type="text"
                      name="edibleUse"
                      value={plantsFormData.edibleUse || ''}
                      onChange={handleFormChange}
                    />
                  </span>
                </li>
                <li>
                  <label htmlFor="use">Use</label>
                  <span>
                    <input
                      type="text"
                      name="use"
                      value={plantsFormData.use || ''}
                      onChange={handleFormChange}
                    />
                  </span>
                </li>
                <li>
                  <label htmlFor="edibleParts">Editable parts</label>
                  <span>
                    <input
                      type="text"
                      name="edibleParts"
                      value={plantsFormData.edibleParts || ''}
                      onChange={handleFormChange}
                    />
                  </span>
                </li>
                <li>
                  <label htmlFor="plantLocation">Plant location</label>
                  <span>
                    <input
                      type="text"
                      name="plantLocation"
                      value={plantsFormData.plantLocation || ''}
                      onChange={handleFormChange}
                    />
                  </span>
                </li>
              </ul>
              <ul className="plantsSection colBig">
                <li>
                  <label htmlFor="plantPart">Plant part</label>
                  <span>
                    <input
                      type="text"
                      name="plantPart"
                      value={plantsFormData.plantPart || ''}
                      onChange={handleFormChange}
                    />
                  </span>
                </li>
                <li>
                  <label htmlFor="scientificName">Scientific name</label>
                  <span>
                    <input
                      type="text"
                      name="scientificName"
                      value={plantsFormData.scientificName || ''}
                      onChange={handleFormChange}
                    />
                  </span>
                </li>
                <li>
                  <label htmlFor="foodGroup">Food group</label>
                  <span>
                    <input
                      type="text"
                      name="foodGroup"
                      value={plantsFormData.foodGroup || ''}
                      onChange={handleFormChange}
                    />
                  </span>
                </li>
                <li>
                  <label htmlFor="sourceDatabase">Source database</label>
                  <span>
                    <input
                      type="text"
                      name="sourceDatabase"
                      value={plantsFormData.sourceDatabase || ''}
                      onChange={handleFormChange}
                    />
                  </span>
                </li>
                <li className="topAlign">
                  <label htmlFor="remarks">Remarks</label>
                  <span>
                    <textarea
                      name="remarks"
                      placeholder="Please start plant research"
                      value={plantsFormData.remarks || ''}
                      onChange={handleFormChange}
                    ></textarea>
                  </span>
                </li>
                <li className="topAlign">
                  <label htmlFor="comment">Comment</label>
                  <span>
                    <textarea
                      name="comment"
                      placeholder="Please start plant research"
                      value={plantsFormData.comment || ''}
                      onChange={handleFormChange}
                    ></textarea>
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="plantsParts-container">
            <div className="add-functionalities">
              <div className="small-title">
                <h2>Plant Functionalities</h2>
                <Link
                  to="javascript:void(0);"
                  className="addBtn"
                  onClick={handleToggle}
                >
                  <span>
                    <ImageLoader
                      className="imgFirst img-fluid"
                      name="plus.svg"
                    />
                    <ImageLoader
                      className="imghover img-fluid"
                      name="plus-green.svg"
                    />
                  </span>
                </Link>
              </div>
              {addFunctionality && (
                <div className="formListing-block">
                  <div className="formSection-New">
                    <ul className="formListing">
                      <li>
                        <label htmlFor="functionality">Functionality</label>
                        <span>
                          <select name="functionality">
                            <option>Select</option>
                          </select>
                        </span>
                      </li>
                      <li className="topAlign">
                        <label htmlFor="explanation">Explanation</label>
                        <span>
                          <textarea name="explanation"></textarea>
                        </span>
                      </li>
                      <li>
                        <label className="lineHeight" htmlFor="bio-active">
                          Bio Active
                          <br />
                          Component
                        </label>
                        <span>
                          <input type="text" name="bio-active" />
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
                          <input type="text" name="source-link" />
                        </span>
                      </li>
                      <li className="topAlign">
                        <label htmlFor="comment">Comment</label>
                        <span>
                          <textarea name="comment"></textarea>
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
              <div className="table-wrapper">
                <DataGrid
                  headerMap={PLANT_FUNCTIONALITIES_GRID_SETTINGS.gridHeaderMap}
                  headerList={PLANT_FUNCTIONALITIES_GRID_SETTINGS.headerKeyList}
                  totalResultCount={plantFunctionalities.totalResultCount}
                  rowList={plantFunctionalities.rowList}
                  stylesMap={PLANT_FUNCTIONALITIES_GRID_SETTINGS.stylesMap}
                  //onRowsSelect={(rowIDList) => {}}
                  onRowEdit={(rowID) => {}}
                />
                {/* <table className="table table-formating tableBulk-upload">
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
                        <Link to="javascript:void(0);">
                          https://link.springet…
                        </Link>
                      </td>
                      <td>
                        <Link to="javascript:void(0);">
                          https://link.springet…
                        </Link>
                      </td>
                      <td>Cannont find into about…</td>
                      <td>
                        <Link className="btnSmall" to="javascript:void(0);">
                          Edit
                        </Link>
                      </td>
                    </tr>
                    <tr>
                      <td>Antioxidant</td>
                      <td>They have found use…</td>
                      <td>Lycopodium Alkaloic…</td>
                      <td>
                        <Link to="javascript:void(0);">
                          https://link.springet…
                        </Link>
                      </td>
                      <td>
                        <Link to="javascript:void(0);">
                          https://link.springet…
                        </Link>
                      </td>
                      <td>Cannont find into about…</td>
                      <td>
                        <Link className="btnSmall" to="javascript:void(0);">
                          Edit
                        </Link>
                      </td>
                    </tr>
                  </tbody>
                </table> */}
              </div>
              <div className="plantsTabs-container">
                <ul className="plantsListing">
                  <li>
                    <Link to="javascript:void(0);">Fruit</Link>
                  </li>
                  <li>
                    <Link className="active" to="javascript:void(0);">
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
                            <label htmlFor="shape-size">
                              Form / Shape & Size
                            </label>
                            <textarea name="shape-size"></textarea>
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
                            <label htmlFor="juiciness1">Juiciness</label>
                            <ol className="pagination" id="juiciness1">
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
                            <label htmlFor="juiciness2">Juiciness</label>
                            <ol className="pagination" id="juiciness2">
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
                            <label htmlFor="juiciness3">Juiciness</label>
                            <ol className="pagination" id="juiciness3">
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
                            <label htmlFor="purge-trap">
                              Taste, including Purge & Trap
                            </label>
                            <textarea name="purge-trap"></textarea>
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
                            <label htmlFor="color-appearance">
                              Color and Appearance
                            </label>
                            <textarea
                              name="color-appearance"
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
                  </div>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlantDetail;
