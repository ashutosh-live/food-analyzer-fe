import { Link } from 'react-router-dom';
import { Carousel } from 'react-responsive-carousel';

import ImageLoader from '../ImageLoader';
import { SERVICE_STATUS } from '../../utils/types';

interface AdditiveDetailFormProps {
  tabID: string;
  tabProps: Record<string, string>[];
  dataID: number;
}

const AdditiveDetailForm = ({
  tabID,
  tabProps,
  dataID,
}: AdditiveDetailFormProps) => {
  const additiveId = dataID;
  console.log(additiveId);
  const progressStatus = useAppSelector((state) => state.additiveDetail.status);
  const { additivesData } = useAppSelector((state) => state.additiveDetail);

  if (!additivesData || !additivesData.name) return <div />;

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
                {plantsData.currentStatus != 1 &&
                  plantsData.currentStatus != 8 && (
                    <li>
                      <Link to="#" onClick={markComplete}>
                        Mark complete
                        {progressStatus === SERVICE_STATUS.INPROGRESS &&
                          !isSaveSpinner && (
                            <div className="spiner">
                              <ImageLoader name="spin.svg" />
                            </div>
                          )}
                      </Link>
                    </li>
                  )}

                <li>
                  <Link to="#" className="active" onClick={saveRecord}>
                    Save record
                    {progressStatus === SERVICE_STATUS.INPROGRESS &&
                      isSaveSpinner && (
                        <div className="spiner">
                          <ImageLoader name="spin.svg" />
                        </div>
                      )}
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
                {plantsData.plantsImages.length < 11 && (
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
                  {plantsData.plantsImages?.length > 0 ? (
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
                <label htmlFor="commonName">Common name</label>
                <span>
                  <input
                    className={commonNameError ? 'error-Danger' : ''}
                    type="text"
                    name="commonName"
                    value={plantsFormData.commonName || ''}
                    onChange={handleFormChange}
                  />
                  {commonNameError != '' && (
                    <p className="error-msz">{commonNameError}</p>
                  )}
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
    </>
  );
};
export default AdditiveDetailForm;
