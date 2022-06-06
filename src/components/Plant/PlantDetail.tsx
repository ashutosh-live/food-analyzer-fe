import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { Carousel } from 'react-responsive-carousel';

import {
  deletePlantImage,
  getPlantData,
  savePlantData,
  savePlantImages,
  setDefaultPlantImage,
} from '../../slices/plantDetail';

import ImageLoader from '../ImageLoader';
import type { PlantData } from '../../utils/types';

interface PlantDetailProps {
  plantId: number | string;
}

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

const PlantDetail = ({ plantId }: PlantDetailProps) => {
  const dispatch = useAppDispatch();
  const { plantsData } = useAppSelector((state) => state.plantDetail);
  const [showModal, setShowModal] = useState(false);
  const [plantsFormData, setPlantsFormData] = useState(
    getPlantFormData(plantsData)
  );
  const [commonNameError, setCommonNameError] = useState('');
  useEffect(() => {
    setPlantsFormData(getPlantFormData(plantsData));
  }, [plantsData]);

  useEffect(() => {
    const plantIdNum = +(plantId || 0);

    dispatch(getPlantData(plantIdNum));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);

  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    validateFormField(event);
    setPlantsFormData({
      ...plantsFormData,
      [event.currentTarget.name]: event.currentTarget.value,
    });
  };

  const validateFormField = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setCommonNameError('');
    if (
      event.target.name === 'commonName' &&
      event.currentTarget.value === ''
    ) {
      setCommonNameError('Please enter the common name');
    }
  };

  //Function to update plant details
  const saveRecord = () => {
    if (commonNameError == '') {
      dispatch(savePlantData(plantsFormData, plantId));
    }
  };

  if (!plantsData || !plantsData.commonName) return <div />;

  //Function to upload plant images
  const uploadImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const formdata = new FormData();
    [...event.currentTarget.files].forEach((file) => {
      formdata.append('images', file);
    });
    dispatch(savePlantImages(formdata, plantId));
  };

  const consthandleToggleModal = () => {
    setShowModal(!showModal);
  };

  //Function to delete plant image
  const deleteImage = (imageId: number) => {
    const plantIdNum = +(plantId || 0);
    dispatch(
      deletePlantImage(imageId, () => {
        dispatch(getPlantData(plantIdNum));
      })
    );
  };

  //Function to set default plant image
  const setDefaultImage = () => {
    const plantIdNum = +(plantId || 0);
    dispatch(setDefaultPlantImage(plantIdNum, imageId));
  };

  return (
    <>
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
                  {plantsData.plantsImages?.length <= 0 ? (
                    <ImageLoader name="image-not-available.jpg" />
                  ) : (
                    <Carousel
                      width={204}
                      showArrows={false}
                      thumbWidth={58}
                      onClickItem={consthandleToggleModal}
                    >
                      {plantsData.plantsImages?.map((plantImage) => (
                        <div key={plantImage.filePath}>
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
                    value={plantsFormData.commonName || ''}
                    onChange={handleFormChange}
                  />
                </span>
                {commonNameError != '' && (
                  <div className="tooltip-custom">
                    <span className="tooltiptext">{commonNameError}</span>
                  </div>
                )}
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
                <label htmlFor="family">Family</label>
                <span>
                  <input
                    type="text"
                    name="family"
                    value={plantsFormData.family || ''}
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
                    value={plantsFormData.edibleUse || ''}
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
                  <Carousel width={204} thumbWidth={167}>
                    {plantsData.plantsImages?.map((plantImage) => (
                      <div key={plantImage.plantImageId}>
                        <img
                          src={`${process.env.IMAGE_PATH}${plantsData.id}/${plantImage.filePath}`}
                          alt={plantImage.fileName}
                        />
                        <div className="tagsSet">
                          <Link
                            to="#"
                            onClick={() => deleteImage(plantImage.plantImageId)}
                          >
                            Remove
                          </Link>
                          <Link
                            to="#"
                            className="defaultBtn"
                            onClick={() =>
                              setDefaultImage(plantImage.plantImageId)
                            }
                          >
                            Set as default
                          </Link>
                        </div>
                      </div>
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
