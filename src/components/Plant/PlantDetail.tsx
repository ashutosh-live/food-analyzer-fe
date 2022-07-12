import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { Carousel } from 'react-responsive-carousel';

import {
  savePlantData,
  savePlantImages,
  setDefaultPlantImage,
  deletePlantImage,
  updatePlantStatus,
} from '../../slices/plantDetail';

import ImageLoader from '../ImageLoader';
import { PlantData, SERVICE_STATUS } from '../../utils/types';
import ImageSlider from '../ImageSlider';
import { toastNotifyError } from '../../slices/toast';
import { hideOverlay, showOverlay } from '../../slices/Overlay';
import ConfirmModal from '../ConfirmModal';
import { PLANT_MSG } from '../../utils/messages';
import { PLANT_REQUIRED_IMAGES } from '../../utils/constants';
import NotFound from '../NotFound';

interface PlantDetailProps {
  plantId: number;
}

const getPlantFormData = (plantsData: Partial<PlantData>) => {
  return {
    commonName: plantsData.commonName,
    scientificName: plantsData.scientificName,
    edibleUse: plantsData.edibleUse,
    edibleParts: plantsData.edibleParts,
    family: plantsData.family,
    remarks: plantsData.remarks,
    comment: plantsData.comment,
  };
};

const PlantDetail = ({ plantId }: PlantDetailProps) => {
  const dispatch = useAppDispatch();
  const progressStatus = useAppSelector((state) => state.plantDetail.status);
  const { plantsData } = useAppSelector((state) => state.plantDetail);
  const [showModal, setShowModal] = useState(false);
  const [plantsFormData, setPlantsFormData] = useState(
    getPlantFormData(plantsData)
  );
  const [commonNameError, setCommonNameError] = useState('');
  const [isSaveBtnClick, setSaveBtnClick] = useState(false);
  const [isShowConfirmModel, setShowConfirmModel] = useState(false);
  const [changeField, setChangeField] = useState('');
  const [valueChange, setValueChange] = useState(false);

  const handleConfirmModal = () => {
    markComplete();
  };
  const handleCancelModal = () => {
    setShowConfirmModel(false);
  };
  useEffect(() => {
    setPlantsFormData(getPlantFormData(plantsData));
  }, [plantsData]);

  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    oldValue: string | undefined
  ) => {
    event.target.name === 'commonName' && validateFormField(event);
    if (oldValue != event.currentTarget.value) {
      setValueChange(true);
      setPlantsFormData({
        ...plantsFormData,
        [event.currentTarget.name]: event.currentTarget.value,
      });
    }
  };

  const validateFormField = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setCommonNameError('');
    if (
      event.target.name === 'commonName' &&
      event.currentTarget.value === ''
    ) {
      setCommonNameError(PLANT_MSG.ENTER_COMMAN_NAME);
    }
  };

  //Function to upload plant images
  const uploadImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFilesCount = event.currentTarget.files?.length || 0;
    const existingFilesCount = plantsData.plantsImages?.length || 0;
    const requiredFilesCount = 10 - existingFilesCount;
    if (selectedFilesCount > requiredFilesCount) {
      dispatch(
        toastNotifyError(`Please select maximum ${requiredFilesCount} images`)
      );
    } else {
      const formdata = new FormData();
      let count = 0;
      [...event.currentTarget.files].forEach((file) => {
        //add default on first image upload
        if (count === 0 && existingFilesCount === 0) {
          const lastIndex = file.name.lastIndexOf('.');
          formdata.append(
            'images',
            file,
            `${file.name.slice(0, lastIndex)}_default.${file.name.slice(
              lastIndex + 1
            )}`
          );
        } else {
          formdata.append('images', file);
        }
        count++;
      });

      dispatch(showOverlay());
      dispatch(
        savePlantImages(formdata, plantId, () => {
          dispatch(hideOverlay());
        })
      );
    }
  };

  const handleDefaultImageChange = (
    imageId: number,
    updatedSliderImages: [],
    callback: any
  ) => {
    dispatch(
      setDefaultPlantImage(plantId, imageId, updatedSliderImages, callback)
    );
  };

  const handleDeleteImage = (imageId: number, callback: any) => {
    dispatch(deletePlantImage(imageId, callback));
  };

  const markComplete = () => {
    setSaveBtnClick(false);
    setShowConfirmModel(false);
    dispatch(updatePlantStatus(plantId));
  };

  const handleBlur = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (valueChange) {
      setSaveBtnClick(true);
      setChangeField(event.target.name);
      if (commonNameError === '') {
        dispatch(savePlantData(plantsFormData, plantId));
        setValueChange(false);
      }
    }
  };

  if (!plantsData || !plantsData.commonName) return <NotFound />;

  return (
    <>
      <div className="row">
        <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
          <ul className="breadcrumb-div">
            <li>
              <Link to="/plants">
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
                {plantsData.currentStatus != 1 &&
                  plantsData.currentStatus != 8 && (
                    <li>
                      <button
                        className="btn btnNormal active"
                        onClick={() => setShowConfirmModel(true)}
                        disabled={
                          progressStatus === SERVICE_STATUS.INPROGRESS &&
                          !isSaveBtnClick
                        }
                      >
                        Mark complete
                      </button>
                    </li>
                  )}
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
                {plantsData.plantsImages &&
                  plantsData.plantsImages.length < PLANT_REQUIRED_IMAGES && (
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
                  {plantsData.plantsImages &&
                  plantsData.plantsImages?.length > 0 ? (
                    <Carousel
                      width={204}
                      showArrows={false}
                      thumbWidth={58}
                      onClickItem={() => setShowModal(true)}
                    >
                      {plantsData.plantsImages?.map((plantImage, index) => (
                        <div key={plantImage.filePath}>
                          <img
                            src={`${process.env.IMAGE_PATH}${plantsData.id}/${plantImage.filePath}`}
                            alt={plantImage.fileName}
                          />
                          {index === 0 && (
                            <div className="tagsStar">
                              <ImageLoader
                                className="imgHover"
                                name="star-hover.svg"
                                alt=""
                                title=""
                              />
                            </div>
                          )}
                        </div>
                      ))}
                    </Carousel>
                  ) : (
                    <ImageLoader name="image-not-available.jpg" />
                  )}
                </div>
              </div>
            </span>
          </div>
          <div className="plantsForm">
            <ul className="plantsSection colSmall">
              <li>
                <label htmlFor="commonName">Common name *</label>
                <span>
                  <input
                    className={commonNameError ? 'error-Danger' : ''}
                    type="text"
                    name="commonName"
                    value={plantsFormData.commonName || ''}
                    onChange={(e) =>
                      handleFormChange(e, plantsFormData.commonName)
                    }
                    onBlur={handleBlur}
                  />
                  {commonNameError != '' && (
                    <p className="error-msz">{commonNameError}</p>
                  )}
                </span>
                {progressStatus === SERVICE_STATUS.INPROGRESS &&
                  changeField === 'commonName' && (
                    <strong id="commonName">
                      <ImageLoader
                        className="imgFirst"
                        name="spin.svg"
                        alt=""
                        title=""
                      />
                    </strong>
                  )}
                {progressStatus === SERVICE_STATUS.SUCCESS &&
                  changeField === 'commonName' && (
                    <strong id="commonName">
                      <div className="autoHide">Saved</div>
                    </strong>
                  )}
              </li>
              <li>
                <label htmlFor="scientificName">Scientific name</label>
                <span>
                  <input
                    type="text"
                    name="scientificName"
                    value={plantsFormData.scientificName || ''}
                    onChange={(e) =>
                      handleFormChange(e, plantsFormData.scientificName)
                    }
                    onBlur={handleBlur}
                  />
                </span>
                {progressStatus === SERVICE_STATUS.INPROGRESS &&
                  changeField === 'scientificName' && (
                    <strong id="scientificName">
                      <ImageLoader
                        className="imgFirst"
                        name="spin.svg"
                        alt=""
                        title=""
                      />
                    </strong>
                  )}
                {progressStatus === SERVICE_STATUS.SUCCESS &&
                  changeField === 'scientificName' && (
                    <strong id="scientificName">
                      <div className="autoHide">Saved</div>
                    </strong>
                  )}
              </li>
              <li>
                <label htmlFor="family">Family {progressStatus}</label>
                <span>
                  <input
                    type="text"
                    name="family"
                    value={plantsFormData.family || ''}
                    onChange={(e) => handleFormChange(e, plantsFormData.family)}
                    onBlur={handleBlur}
                  />
                </span>
                {progressStatus === SERVICE_STATUS.INPROGRESS &&
                  changeField === 'family' && (
                    <strong id="family">
                      <ImageLoader
                        className="imgFirst"
                        name="spin.svg"
                        alt=""
                        title=""
                      />
                    </strong>
                  )}
                {progressStatus === SERVICE_STATUS.SUCCESS &&
                  changeField === 'family' && (
                    <strong id="family">
                      <div className="autoHide">Saved</div>
                    </strong>
                  )}
              </li>
            </ul>
            <ul className="plantsSection colBig">
              <li>
                <label htmlFor="edibleUse">Edible uses</label>
                <span>
                  <input
                    type="text"
                    name="edibleUse"
                    value={plantsFormData.edibleUse || ''}
                    onChange={(e) =>
                      handleFormChange(e, plantsFormData.edibleUse)
                    }
                    onBlur={handleBlur}
                  />
                </span>
                {progressStatus === SERVICE_STATUS.INPROGRESS &&
                  changeField === 'edibleUse' && (
                    <strong id="edibleUse">
                      <ImageLoader
                        className="imgFirst"
                        name="spin.svg"
                        alt=""
                        title=""
                      />
                    </strong>
                  )}
                {progressStatus === SERVICE_STATUS.SUCCESS &&
                  changeField === 'edibleUse' && (
                    <strong id="edibleUse">
                      <div className="autoHide">Saved</div>
                    </strong>
                  )}
              </li>
              <li>
                <label htmlFor="edibleParts">Edible parts</label>
                <span>
                  <input
                    type="text"
                    name="edibleParts"
                    value={plantsFormData.edibleParts || ''}
                    onChange={(e) =>
                      handleFormChange(e, plantsFormData.edibleParts)
                    }
                    onBlur={handleBlur}
                  />
                </span>
                {progressStatus === SERVICE_STATUS.INPROGRESS &&
                  changeField === 'edibleParts' && (
                    <strong id="edibleParts">
                      <ImageLoader
                        className="imgFirst"
                        name="spin.svg"
                        alt=""
                        title=""
                      />
                    </strong>
                  )}
                {progressStatus === SERVICE_STATUS.SUCCESS &&
                  changeField === 'edibleParts' && (
                    <strong id="edibleParts">
                      <div className="autoHide">Saved</div>
                    </strong>
                  )}
              </li>
              <li className="topAlign">
                <label htmlFor="remarks">Remarks</label>
                <span>
                  <textarea
                    name="remarks"
                    value={plantsFormData.remarks || ''}
                    onChange={(e) =>
                      handleFormChange(e, plantsFormData.remarks)
                    }
                    onBlur={handleBlur}
                  ></textarea>
                </span>
                {progressStatus === SERVICE_STATUS.INPROGRESS &&
                  changeField === 'remarks' && (
                    <strong id="remarks">
                      <ImageLoader
                        className="imgFirst"
                        name="spin.svg"
                        alt=""
                        title=""
                      />
                    </strong>
                  )}
                {progressStatus === SERVICE_STATUS.SUCCESS &&
                  changeField === 'remarks' && (
                    <strong id="remarks">
                      <div className="autoHide">Saved</div>
                    </strong>
                  )}
              </li>
              <li className="topAlign">
                <label htmlFor="comment">Comment</label>
                <span>
                  <textarea
                    name="comment"
                    value={plantsFormData.comment || ''}
                    onChange={(e) =>
                      handleFormChange(e, plantsFormData.comment)
                    }
                    onBlur={handleBlur}
                  ></textarea>
                </span>
                {progressStatus === SERVICE_STATUS.INPROGRESS &&
                  changeField === 'comment' && (
                    <strong id="comment">
                      <ImageLoader
                        className="imgFirst"
                        name="spin.svg"
                        alt=""
                        title=""
                      />
                    </strong>
                  )}
                {progressStatus === SERVICE_STATUS.SUCCESS &&
                  changeField === 'comment' && (
                    <strong id="comment">
                      <div className="autoHide">Saved</div>
                    </strong>
                  )}
              </li>
            </ul>
          </div>
        </div>
      </div>
      {showModal && (
        <ImageSlider
          sliderID={plantId}
          imagesList={plantsData.plantsImages || []}
          handleClose={() => setShowModal(false)}
          handleDeleteImage={handleDeleteImage}
          handleDefaultImageChange={handleDefaultImageChange}
        />
      )}
      {isShowConfirmModel && (
        <ConfirmModal
          isShowModal={true}
          handleCancel={handleCancelModal}
          handleConfirm={handleConfirmModal}
          message={PLANT_MSG.MARK_COMPLETE}
        />
      )}
    </>
  );
};
export default PlantDetail;
