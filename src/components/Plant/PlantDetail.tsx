import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { Carousel } from 'react-responsive-carousel';

import {
  savePlantData,
  savePlantImages,
  setDefaultPlantImage,
  deletePlantImage,
} from '../../slices/plantDetail';

import ImageLoader from '../ImageLoader';
import { PlantData, SERVICE_STATUS } from '../../utils/types';
import ImageSlider from '../ImageSlider';
import { toastNotifyError } from '../../slices/toast';
import { hideOverlay, showOverlay } from '../../slices/Overlay';
import { PLANT_MSG } from '../../utils/messages';
import { PLANT_REQUIRED_IMAGES } from '../../utils/constants';

interface PlantDetailProps {
  dataID: number;
  readOnly: boolean;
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

const PlantDetail = ({ dataID, readOnly }: PlantDetailProps) => {
  const dispatch = useAppDispatch();
  const plantId: number = dataID;
  const progressStatus = useAppSelector((state) => state.plantDetail.status);
  const { plantsData, plantsImages } = useAppSelector(
    (state) => state.plantDetail
  );
  const [showModal, setShowModal] = useState(false);
  const [plantsFormData, setPlantsFormData] = useState(
    getPlantFormData(plantsData)
  );
  const [commonNameError, setCommonNameError] = useState('');
  const [scientificNameError, setScientificNameError] = useState('');
  const [familyError, setFamilyError] = useState('');
  const [edibleUseError, setEdibleUseError] = useState('');
  const [ediblePartsError, setEdiblePartsError] = useState('');
  const [changeField, setChangeField] = useState('');
  const [valueChange, setValueChange] = useState(false);

  useEffect(() => {
    setPlantsFormData(getPlantFormData(plantsData));
  }, [plantsData]);

  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    oldValue: string | undefined
  ) => {
    event.target.name === 'commonName' && validateFormField(event);
    event.target.name === 'scientificName' && validateFormField(event);
    event.target.name === 'family' && validateFormField(event);
    event.target.name === 'edibleUse' && validateFormField(event);
    event.target.name === 'edibleParts' && validateFormField(event);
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
    setScientificNameError('');
    setFamilyError('');
    setEdibleUseError('');
    setEdiblePartsError('');
    if (
      event.target.name === 'commonName' &&
      event.currentTarget.value === ''
    ) {
      setCommonNameError(PLANT_MSG.ENTER_COMMAN_NAME);
    }
    if (
      event.target.name === 'scientificName' &&
      event.currentTarget.value === ''
    ) {
      setScientificNameError(PLANT_MSG.ENTER_SCIENTIFIC_NAME);
    }
    if (event.target.name === 'family' && event.currentTarget.value === '') {
      setFamilyError(PLANT_MSG.ENTER_FAMILY_NAME);
    }
    if (event.target.name === 'edibleUse' && event.currentTarget.value === '') {
      setEdibleUseError(PLANT_MSG.ENTER_EDIBLE_PARTS);
    }
    if (
      event.target.name === 'edibleParts' &&
      event.currentTarget.value === ''
    ) {
      setEdiblePartsError(PLANT_MSG.ENTER_EDIBLE_USES);
    }
  };

  //Function to upload plant images
  const uploadImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFilesCount = event.currentTarget.files?.length || 0;
    const existingFilesCount = plantsImages?.length || 0;
    const requiredFilesCount = PLANT_REQUIRED_IMAGES - existingFilesCount;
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

  const handleBlur = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (valueChange) {
      setChangeField(event.target.name);
      if (
        commonNameError === '' &&
        scientificNameError === '' &&
        familyError === '' &&
        edibleUseError === '' &&
        ediblePartsError === ''
      ) {
        dispatch(savePlantData(plantsFormData, plantId));
        setValueChange(false);
      }
    }
  };
  if (!plantsData || !plantsData.commonName) return <div />;
  return (
    <>
      <div className="row">
        {/* <div className="small-title-new">
          <h2>Plant Detail</h2>
        </div> */}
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
                {readOnly == false &&
                  plantsImages &&
                  plantsImages.length < PLANT_REQUIRED_IMAGES && (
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
                  {plantsImages && plantsImages?.length > 0 ? (
                    <Carousel
                      width={204}
                      showArrows={false}
                      thumbWidth={58}
                      onClickItem={() => setShowModal(true)}
                    >
                      {plantsImages?.map((plantImage, index) => (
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
                    readOnly={readOnly}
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
                <label htmlFor="scientificName">Scientific name *</label>
                <span>
                  <input
                    className={scientificNameError ? 'error-Danger' : ''}
                    type="text"
                    name="scientificName"
                    value={plantsFormData.scientificName || ''}
                    onChange={(e) =>
                      handleFormChange(e, plantsFormData.scientificName)
                    }
                    onBlur={handleBlur}
                    readOnly={readOnly}
                  />
                  {scientificNameError != '' && (
                    <p className="error-msz">{scientificNameError}</p>
                  )}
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
                <label htmlFor="family">Family *</label>
                <span>
                  <input
                    className={familyError ? 'error-Danger' : ''}
                    type="text"
                    name="family"
                    value={plantsFormData.family || ''}
                    onChange={(e) => handleFormChange(e, plantsFormData.family)}
                    onBlur={handleBlur}
                    readOnly={readOnly}
                  />
                  {familyError != '' && (
                    <p className="error-msz">{familyError}</p>
                  )}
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
                <label htmlFor="edibleUse">Edible uses *</label>
                <span>
                  <input
                    className={edibleUseError ? 'error-Danger' : ''}
                    type="text"
                    name="edibleUse"
                    value={plantsFormData.edibleUse || ''}
                    onChange={(e) =>
                      handleFormChange(e, plantsFormData.edibleUse)
                    }
                    onBlur={handleBlur}
                    readOnly={readOnly}
                  />
                  {edibleUseError != '' && (
                    <p className="error-msz">{edibleUseError}</p>
                  )}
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
                <label htmlFor="edibleParts">Edible parts *</label>
                <span>
                  <input
                    className={ediblePartsError ? 'error-Danger' : ''}
                    type="text"
                    name="edibleParts"
                    value={plantsFormData.edibleParts || ''}
                    onChange={(e) =>
                      handleFormChange(e, plantsFormData.edibleParts)
                    }
                    onBlur={handleBlur}
                    readOnly={readOnly}
                  />
                  {ediblePartsError != '' && (
                    <p className="error-msz">{ediblePartsError}</p>
                  )}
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
                    readOnly={readOnly}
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
                    readOnly={readOnly}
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
          imagesList={plantsImages || []}
          handleClose={() => setShowModal(false)}
          handleDeleteImage={handleDeleteImage}
          handleDefaultImageChange={handleDefaultImageChange}
        />
      )}
      {/* {isShowConfirmModel && (
        <ConfirmModal
          isShowModal={true}
          handleCancel={handleCancelModal}
          handleConfirm={handleConfirmModal}
          message={PLANT_MSG.MARK_COMPLETE}
        />
      )} */}
    </>
  );
};
export default PlantDetail;
