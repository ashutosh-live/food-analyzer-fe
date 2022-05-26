import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks';
import { getPlantData } from '../slices/plantDetail';

import ImageLoader from './ImageLoader';

const PlantDetail = () => {
  const { state } = useLocation();
  const plantId = state?.id;
  const dispatch = useAppDispatch();

  const plantsData = useAppSelector((state) => state.plantDetail.plantsData);

  useEffect(() => {
    // Update the document title using the browser API
    dispatch(getPlantData(plantId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  // };

  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <div className="row">
          <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
            <ul className="breadcrumb-div">
              <li>
                <Link to="javascript:void(0);">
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
                    <Link to="javascript:void(0);" className="active">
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
                  <label>Plant photo</label>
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
                  <label>Common name</label>
                  <span>
                    <input
                      type="text"
                      name=""
                      value={plantsData.commonName || ''}
                      onChange={() => {}}
                    />
                  </span>
                </li>
                <li>
                  <label>Family</label>
                  <span>
                    <input
                      type="text"
                      name=""
                      value={`${plantsData.family || ''}`}
                      onChange={() => {}}
                    />
                  </span>
                </li>
                <li>
                  <label>Editable rating</label>
                  <span>
                    <ImageLoader name="rating-img.png" />
                  </span>
                </li>
                <li>
                  <label>Editable uses</label>
                  <span>
                    <input
                      type="text"
                      name=""
                      value={`${plantsData.edible_parts || ''}`}
                      onChange={() => {}}
                    />
                  </span>
                </li>
                <li>
                  <label>Use</label>
                  <span>
                    <input
                      type="text"
                      name=""
                      value={`${plantsData.edible_parts || ''}`}
                      onChange={() => {}}
                    />
                  </span>
                </li>
                <li>
                  <label>Editable parts</label>
                  <span>
                    <input
                      type="text"
                      name=""
                      value={`${plantsData.edible_parts || ''}`}
                      onChange={() => {}}
                    />
                  </span>
                </li>
                <li>
                  <label>Plant location</label>
                  <span>
                    <input
                      type="text"
                      name=""
                      value={`${plantsData.edible_parts || ''}`}
                      onChange={() => {}}
                    />
                  </span>
                </li>
                <li>
                  <label>Plant part</label>
                  <span>
                    <input
                      type="text"
                      name=""
                      value={`${plantsData.edible_parts || ''}`}
                      onChange={() => {}}
                    />
                  </span>
                </li>
              </ul>
              <ul className="plantsSection colBig">
                <li>
                  <label>Category</label>
                  <span>
                    <input
                      type="text"
                      name=""
                      value={`${plantsData.edible_parts || ''}`}
                      onChange={() => {}}
                    />
                  </span>
                </li>
                <li>
                  <label>Sub category</label>
                  <span>
                    <input
                      type="text"
                      name=""
                      value={`${plantsData.edible_parts || ''}`}
                      onChange={() => {}}
                    />
                  </span>
                </li>
                <li>
                  <label>Scientific name</label>
                  <span>
                    <input
                      type="text"
                      name=""
                      value={`${plantsData.edible_parts || ''}`}
                      onChange={() => {}}
                    />
                  </span>
                </li>
                <li>
                  <label>Food group</label>
                  <span>
                    <input
                      type="text"
                      name=""
                      value={`${plantsData.edible_parts || ''}`}
                      onChange={() => {}}
                    />
                  </span>
                </li>
                <li>
                  <label>Source database</label>
                  <span>
                    <input
                      type="text"
                      name=""
                      value={`${plantsData.edible_parts || ''}`}
                      onChange={() => {}}
                    />
                  </span>
                </li>
                <li className="topAlign">
                  <label>Remarks</label>
                  <span>
                    <textarea
                      onChange={() => {}}
                      placeholder="Please start plant research"
                      value={`${plantsData.description || ''}`}
                    ></textarea>
                  </span>
                </li>
                <li className="topAlign">
                  <label>Comment</label>
                  <span>
                    <textarea
                      onChange={() => {}}
                      placeholder="Please start plant research"
                      value={`${plantsData.description || ''}`}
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
                <Link to="javascript:void(0);" className="addBtn">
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
              <div className="formListing-block">
                <div className="formSection-New">
                  <ul className="formListing">
                    <li>
                      <label>Functionality</label>
                      <span>
                        <select>
                          <option>Select</option>
                        </select>
                      </span>
                    </li>
                    <li className="topAlign">
                      <label>Explanation</label>
                      <span>
                        <textarea></textarea>
                      </span>
                    </li>
                    <li>
                      <label className="lineHeight">
                        Bio Active
                        <br />
                        Component
                      </label>
                      <span>
                        <input type="text" name="" />
                      </span>
                    </li>
                  </ul>
                  <ul className="formListing">
                    <li>
                      <label>Source</label>
                      <span>
                        <select>
                          <option>Select</option>
                        </select>
                      </span>
                    </li>
                    <li>
                      <label>Source link</label>
                      <span>
                        <input type="text" name="" />
                      </span>
                    </li>
                    <li className="topAlign">
                      <label>Comment</label>
                      <span>
                        <textarea></textarea>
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
                </table>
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
                            <label>Form / Shape & Size</label>
                            <textarea></textarea>
                          </li>
                          <li>
                            <label>Texture</label>
                            <textarea></textarea>
                          </li>
                          <li>
                            <label>Smell</label>
                            <textarea></textarea>
                          </li>
                          <li>
                            <label>Juiciness</label>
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
                            <label>Juiciness</label>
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
                            <label>Juiciness</label>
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
                            <label>Taste, including Purge & Trap</label>
                            <textarea></textarea>
                          </li>
                          <li>
                            <label>Plasticity</label>
                            <textarea></textarea>
                          </li>
                          <li>
                            <label>Sound</label>
                            <textarea></textarea>
                          </li>
                          <li>
                            <label>Color and Appearance</label>
                            <textarea className="longInput"></textarea>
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
