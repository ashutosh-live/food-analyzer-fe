import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PlantFunctionalities from './PlantFunctionalities';
import PlantProperties from './PlantProperties';
import PlantExtract from './PlantExtract';
import { useAppDispatch, useAppSelector } from '../../hooks';

import {
  getPlantFunctionalities,
  getLookUp,
  getPlantPartsLookUp,
  getSourceLookUp,
  getPlantData,
  getPlantExtractions,
  getPlantFormsLookUp,
  updatePlantStatus,
} from '../../slices/plantDetail';
import { hideOverlay, showOverlay } from '../../slices/Overlay';
import PlantLog from './PlantLog';
import { PLANT_DETAIL_TABS, PLANT_LOG_PERMISSION } from '../../utils/constants';
import NotFound from '../NotFound';
import TabPaneGrid from '../TabPaneGrid';
import ImageLoader from '../ImageLoader';
import { SERVICE_STATUS } from '../../utils/types';
import ConfirmModal from '../ConfirmModal';
import { PLANT_MSG } from '../../utils/messages';

const PlantWrapper = () => {
  const dispatch = useAppDispatch();
  const plantId = +(useParams().plantId || 0);
  const [isSaveBtnClick, setSaveBtnClick] = useState(false);
  const [isShowConfirmModel, setShowConfirmModel] = useState(false);
  useEffect(() => {
    (async () => {
      dispatch(showOverlay());
      await dispatch(
        getPlantData(plantId, () => {
          dispatch(getPlantFunctionalities(plantId));
          dispatch(getPlantExtractions(plantId));
          dispatch(hideOverlay());
          dispatch(getLookUp());
          dispatch(getPlantPartsLookUp());
          dispatch(getSourceLookUp());
          dispatch(getPlantFormsLookUp());
        })
      );
      dispatch(hideOverlay());
    })();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);
  const {
    plantsData,
    plantFunctionalities,
    plantExtractions,
    errorMsg,
    plantName,
  } = useAppSelector((state) => state.plantDetail);
  const authRoles = useAppSelector((state) => state.auth.authRolesLabel);
  const markComplete = () => {
    setSaveBtnClick(false);
    setShowConfirmModel(false);
    dispatch(updatePlantStatus(plantId));
  };
  const handleConfirmModal = () => {
    markComplete();
  };
  const handleCancelModal = () => {
    setShowConfirmModel(false);
  };
  if (errorMsg && errorMsg === 'GEN0012') return <NotFound homeUrl="/plants" />;
  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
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
              <li>{plantsData.commonName}</li>
            </ul>
          </div>
          <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
            <div className="main-title">
              <h1>{plantsData.commonName}</h1>
              <div className="rightPanel">
                <ul className="action-btn">
                  {plantsData.currentStatus != 1 &&
                    plantsData.currentStatus != 8 && (
                      <li>
                        <button
                          className="btn btnNormal active"
                          onClick={() => setShowConfirmModel(true)}
                          disabled={
                            plantsData.status === SERVICE_STATUS.INPROGRESS &&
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
          <div className="additiveDetails-tabs">
            <TabPaneGrid
              tabList={PLANT_DETAIL_TABS}
              activeTab="plantDetail"
              dataID={plantId}
              plantExtractionId={0}
            />
          </div>
        </div>
        <PlantFunctionalities
          plantId={plantId}
          plantFunctionalities={plantFunctionalities}
        />
        <PlantExtract plantId={plantId} plantExtractions={plantExtractions} />
        <PlantProperties
          plantId={plantId}
          plantExtractions={plantExtractions}
          readOnly={false}
        />
        {PLANT_LOG_PERMISSION.some((v) => authRoles?.includes(v)) && (
          <PlantLog plantId={plantId} />
        )}
      </div>
      {isShowConfirmModel && (
        <ConfirmModal
          isShowModal={true}
          handleCancel={handleCancelModal}
          handleConfirm={handleConfirmModal}
          message={PLANT_MSG.MARK_COMPLETE}
        />
      )}
    </section>
  );
};
export default PlantWrapper;
