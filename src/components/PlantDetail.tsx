import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks';
import { Carousel } from 'react-responsive-carousel';
import { nanoid } from 'nanoid/non-secure';

import {
  getPlantData,
  getPlantFunctionalities,
  savePlantData,
  savePlantImages,
} from '../slices/plantDetail';
import {
  PLANT_DETAIL_GRID_SETTINGS,
  PLANT_DETAIL_TABS,
} from '../utils/constants';
import DataGrid from './DataGrid';

import ImageLoader from './ImageLoader';
import TabPaneGrid from './TabPaneGrid';
import { PlantData } from '../utils/types';

const getPlantFormData = (plantsData: Partial<PlantData>) => {
  return {
    commonName: plantsData.commonName,
    scientificName: plantsData.scientificName,
    edibleUse: plantsData.edibleUse,
    edibleParts: plantsData.edibleParts,
    family: plantsData.family,
    remarks: plantsData.remarks,
    comments: plantsData.comments,
  };
};

const PlantDetail = () => {
  const { plantId } = useParams();
  const dispatch = useAppDispatch();

  const { plantsData, plantFunctionalities } = useAppSelector(
    (state) => state.plantDetail
  );
  const [showModal, setShowModal] = useState(false);
  const [addFunctionality, setAddFunctionality] = useState(false);
  const [plantsFormData, setPlantsFormData] = useState(
    getPlantFormData(plantsData)
  );

  useEffect(() => {
    setPlantsFormData(getPlantFormData(plantsData));
  }, [plantsData]);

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
    console.log('I am in handleFormChange');
    console.log(plantsFormData);
  };

  const saveRecord = () => {
    dispatch(savePlantData(plantsFormData, plantId));
  };

  if (!plantsData || !plantsData.commonName) return <div />;

  const uploadImage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const formdata = new FormData();
    [...event.currentTarget.files].forEach((file) => {
      formdata.append('images', file);
    });
    dispatch(savePlantImages(formdata, plantId));
  };

  const consthandleToggleModal = () => {
    setShowModal(!showModal);
  };

  return (
    <>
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
              <div className="sliderCustom">
                <label htmlFor="plus">Plant photo</label>
                <span>
                  <div className="galleryView">
                    <input
                      type="file"
                      multiple={true}
                      id="formFile"
                      style={{ display: 'none' }}
                      onChange={uploadImage}
                      max={5}
                      accept="image/*"
                    />
                    {plantsData.plantsImages.length <= 10 && (
                      <label className="addBtn" htmlFor="formFile">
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
                      </label>
                    )}
                    <div className="plants-bigPhoto">
                      {plantsData.plantsImages?.length == 0 || '' ? (
                        <ImageLoader name="image-not-available.jpg" />
                      ) : (
                        <Carousel
                          width={204}
                          showArrows={false}
                          thumbWidth={58}
                          onClickItem={consthandleToggleModal}
                        >
                          {plantsData.plantsImages?.map((plantImage) => (
                            <div key={nanoid()}>
                              <img
                                src={`${process.env.IMAGE_PATH}${plantsData.id}/${plantImage.filePath}`}
                                alt={plantImage.fileName}
                              />
                            </div>
                          ))}
                        </Carousel>
                      )}
                    </div>
                  </div>
                </span>
              </div>
              <div className="plantsForm">
                <ul className="plantsSection colSmall">
                  <li>
                    <label htmlFor="commonName">Common name</label>
                    <span>
                      <input
                        type="text"
                        name="commonName"
                        defaultValue={plantsFormData.commonName || ''}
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
                        defaultValue={plantsFormData.scientificName || ''}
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
                </ul>
                <ul className="plantsSection colBig">
                  <li>
                    <label htmlFor="edibleUse">Editable uses</label>
                    <span>
                      <input
                        type="text"
                        name="edibleUse"
                        defaultValue={plantsFormData.edibleUse || ''}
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
                        defaultValue={plantsFormData.edibleParts || ''}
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
                        defaultValue={plantsFormData.remarks || ''}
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
                        defaultValue={plantsFormData.comment || ''}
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
                    dataGridSettings={{
                      ...PLANT_DETAIL_GRID_SETTINGS,
                      limit: plantFunctionalities.length,
                      showResults: false,
                    }}
                    gridData={{
                      ...plantFunctionalities,
                      totalResultCount: plantFunctionalities.length,
                    }}
                    onRowEdit={(rowID) => {}}
                  />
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
                  <TabPaneGrid tabList={PLANT_DETAIL_TABS} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div
        className={showModal ? 'customModal modalOpen' : 'customModal'}
        id="sliderModal"
      >
        <ImageLoader name="bg-slider.jpg" className="fixedBg" alt="" />
        <span className="closeBtn">
          <Link to="#" onClick={consthandleToggleModal}>
            <ImageLoader name="close-icon.png" alt="" />
          </Link>
        </span>
        <div className="sliderSection">
          <div id="sliderMain" role="main">
            <section className="slider">
              <div id="slider" className="flexslider">
                <ul className="slides">
                  <Carousel width={204} showArrows={true} thumbWidth={58}>
                    {plantsData.plantsImages?.map((plantImage) => (
                      <li key={nanoid()}>
                        <img
                          src={`${process.env.IMAGE_PATH}${plantsData.id}/${plantImage.filePath}`}
                          alt={plantImage.fileName}
                        />
                        <div className="tagsSet">
                          <Link to="javascript:void(0)">Remove</Link>
                          <Link to="javascript:void(0)" className="defaultBtn">
                            Set as default
                          </Link>
                        </div>
                      </li>
                    ))}
                  </Carousel>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default PlantDetail;
