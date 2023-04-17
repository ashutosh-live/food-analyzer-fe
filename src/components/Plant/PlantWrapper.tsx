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
  getPlantExtractions,
  updatePlantStatus,
  getPlantData,
  updateReworkPending,
  getLabSamplesByPlantId,
  updateIsOriginal,
  getPlantFormsLookUp,
  getPlantActivityLogs,
} from '../../slices/plantDetail';

import { hideOverlay, showOverlay } from '../../slices/Overlay';
import PlantLog from './PlantLog';
import {
  TASK_STATUS,
  PLANT_DETAIL_TABS,
  PLANT_LOG_PERMISSION,
  TASK_REWORK_PERMISSION,
  MARK_COMPLETE_ALLOWED,
} from '../../utils/constants';
import NotFound from '../NotFound';
import TabPaneGrid from '../TabPaneGrid';
import ImageLoader from '../ImageLoader';
import { SERVICE_STATUS } from '../../utils/types';
import ConfirmModal from '../ConfirmModal';
import { PLANT_MSG } from '../../utils/messages';
import SamplesLabValidation from '../labValidation/SamplesLabValidation';

const PlantWrapper = () => {
  const dispatch = useAppDispatch();
  const plantId = +(useParams().plantId || 0);
  const [isSaveBtnClick, setSaveBtnClick] = useState(false);
  const [isShowConfirmModel, setShowConfirmModel] = useState(false);
  const [currentModal, setCurrentModal] = useState('');
  const [activeLeftMenu, setActiveLeftMenu] = useState('nav-plant-details');
  const [showFunctionalityForm, setShowFunctionalityForm] = useState(false);

  const {
    plantsData,
    plantFunctionalities,
    plantExtractions,
    errorMsg,
    plantName,
    plantCurrentStatus,
    labSamples,
    isOriginal,
  } = useAppSelector((state) => state.plantDetail);
  const [currentIsOriginal, setCurrentIsOriginal] = useState<string>('');
  useEffect(() => {
    (async () => {
      dispatch(showOverlay());
      await dispatch(
        getPlantData(plantId, () => {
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

  useEffect(() => {
    setCurrentIsOriginal(isOriginal);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantsData]);

  const authRoles = useAppSelector((state) => state.auth.authRolesLabel);
  const markComplete = () => {
    dispatch(updatePlantStatus(plantId));
  };
  const handleReworkPending = () => {
    dispatch(updateReworkPending(plantId));
  };
  const handleConfirmModal = () => {
    setSaveBtnClick(false);
    setShowConfirmModel(false);
    currentModal == 'markReworkPending'
      ? handleReworkPending()
      : markComplete();
  };
  const handleCancelModal = () => {
    setShowConfirmModel(false);
  };
  const handleCurrentModel = (modal: string) => {
    setCurrentModal(modal);
    setShowConfirmModel(true);
  };

  const handleIsOriginal = (value: string) => {
    setCurrentIsOriginal(value);
    dispatch(updateIsOriginal(plantId, value, plantsData.scientificName));
  };

  const handleShowMorePlants = () => {
    const otherPlants = plantsData.otherPlants;
    otherPlants &&
      otherPlants.length > 0 &&
      otherPlants?.map((plant: any, index: number) => {
        window.open(`/plants/${plant.id}`, `${index}`);
      });
  };

  const handleLeftMenuClick = (leftMenuId: string) => {
    setActiveLeftMenu(leftMenuId);
    dispatch(showOverlay());
    if (leftMenuId === 'nav-plant-funcationalities') {
      dispatch(getPlantFunctionalities(plantId));
      setShowFunctionalityForm(false);
      dispatch(hideOverlay());
    } else if (leftMenuId === 'nav-plant-preparations') {
      dispatch(getPlantExtractions(plantId));
      setShowFunctionalityForm(false);
      dispatch(hideOverlay());
    } else if (leftMenuId === 'nav-lab-validation') {
      dispatch(getLabSamplesByPlantId(plantId));
      setShowFunctionalityForm(false);
      dispatch(hideOverlay());
    } else if (leftMenuId === 'nav-activity-log') {
      dispatch(getPlantActivityLogs(plantId));
      dispatch(hideOverlay());
    } else if (leftMenuId === 'nav-plant-details') {
      dispatch(hideOverlay());
    }
  };

  if (errorMsg && errorMsg === 'GEN0012') return <NotFound homeUrl="/plants" />;
  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <div className="row">
          <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
            <div className="top-breadcrumb-header">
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
                <li>{plantName}</li>
              </ul>
              <div className="rightPanel">
                <ul className="action-btn">
                  <li>
                    {plantCurrentStatus != TASK_STATUS.Rework_Pending &&
                      plantCurrentStatus != TASK_STATUS.Unassigned &&
                      TASK_REWORK_PERMISSION.some((v) =>
                        authRoles?.includes(v)
                      ) && (
                        <button
                          className={
                            MARK_COMPLETE_ALLOWED.includes(plantCurrentStatus)
                              ? 'btn btnNormal'
                              : 'btn btnNormal active'
                          }
                          onClick={() =>
                            handleCurrentModel('markReworkPending')
                          }
                          disabled={
                            plantsData.status === SERVICE_STATUS.INPROGRESS &&
                            !isSaveBtnClick
                          }
                        >
                          Rework Pending
                        </button>
                      )}
                  </li>
                  <li>
                    {MARK_COMPLETE_ALLOWED.includes(plantCurrentStatus) && (
                      <button
                        className="btn btnNormal active"
                        onClick={() => handleCurrentModel('markComplete')}
                        disabled={
                          plantsData.status === SERVICE_STATUS.INPROGRESS &&
                          !isSaveBtnClick
                        }
                      >
                        Mark complete
                      </button>
                    )}
                  </li>
                  {plantsData.otherPlants && plantsData.otherPlants.length > 0 && (
                    <li>
                      <button
                        className="btn btnNormal active"
                        onClick={handleShowMorePlants}
                      >
                        {' '}
                        Show More Plants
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
            <div className="radioBtn-Type">
              <div className="radio">
                <p>
                  <input
                    type="radio"
                    name="isOriginal"
                    id="isOriginal-1"
                    value="1"
                    onChange={() => handleIsOriginal('1')}
                    checked={currentIsOriginal == '1'}
                  />
                  <label htmlFor="isOriginal-1">Original</label>
                </p>
                <p>
                  <input
                    type="radio"
                    name="isOriginal"
                    id="isOriginal-2"
                    value="0"
                    onChange={() => handleIsOriginal('0')}
                    checked={currentIsOriginal == '0'}
                  />
                  <label htmlFor="isOriginal-2">Duplicate</label>
                </p>
              </div>
            </div>
          </div>
          <div className="full-left-panel-tabs">
            <div className="fixed-left-panel">
              <nav>
                <div className="nav nav-tabs" id="nav-tab" role="tablist">
                  <button
                    className={`nav-link ${
                      activeLeftMenu === 'nav-plant-details' ? 'active' : ''
                    }`}
                    id="nav-plant-details-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#nav-plant-details"
                    type="button"
                    role="tab"
                    aria-controls="nav-details"
                    aria-selected="true"
                    onClick={() => handleLeftMenuClick('nav-plant-details')}
                  >
                    Plant Details
                  </button>
                  <button
                    className={`nav-link ${
                      activeLeftMenu === 'nav-plant-funcationalities'
                        ? 'active'
                        : ''
                    }`}
                    id="nav-plant-funcationalities-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#nav-plant-funcationalities"
                    type="button"
                    role="tab"
                    aria-controls="nav-funcationalities"
                    aria-selected="false"
                    onClick={() =>
                      handleLeftMenuClick('nav-plant-funcationalities')
                    }
                  >
                    Functionalties
                  </button>
                  <button
                    className={`nav-link ${
                      activeLeftMenu === 'nav-plant-preparations'
                        ? 'active'
                        : ''
                    }`}
                    id="nav-plant-preparations-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#nav-plant-preparations"
                    type="button"
                    role="tab"
                    aria-controls="nav-preparations"
                    aria-selected="false"
                    onClick={() =>
                      handleLeftMenuClick('nav-plant-preparations')
                    }
                  >
                    Preparations
                  </button>
                  <button
                    className={`nav-link ${
                      activeLeftMenu === 'nav-lab-validation' ? 'active' : ''
                    }`}
                    id="nav-lab-validation-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#nav-lab-validation"
                    type="button"
                    role="tab"
                    aria-controls="nav-lab-validation"
                    aria-selected="false"
                    onClick={() => handleLeftMenuClick('nav-lab-validation')}
                  >
                    Lab Validation
                  </button>
                  <button
                    className={`nav-link ${
                      activeLeftMenu === 'nav-activity-log' ? 'active' : ''
                    }`}
                    id="nav-activity-log-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#nav-activity-log"
                    type="button"
                    role="tab"
                    aria-controls="nav-activity-log"
                    aria-selected="false"
                    onClick={() => handleLeftMenuClick('nav-activity-log')}
                  >
                    Activity Log
                  </button>
                </div>
              </nav>
            </div>
            <div className="fixed-right-panel">
              <div className="tab-content" id="nav-tabContent">
                <div
                  className={`tab-pane plantsTabs-inner fade ${
                    activeLeftMenu === 'nav-plant-details'
                      ? 'show active'
                      : 'tab-pane fade'
                  }`}
                  id="nav-plant-details-tab"
                  role="tabpanel"
                  aria-labelledby="nav-plant-details-tab"
                >
                  <TabPaneGrid
                    tabList={PLANT_DETAIL_TABS}
                    activeTab="plantDetail"
                    dataID={plantId}
                    plantExtractionId={0}
                  />
                </div>
                <div
                  className={`tab-pane fade ${
                    activeLeftMenu === 'nav-plant-funcationalities'
                      ? 'show active'
                      : 'tab-pane fade'
                  }`}
                  id="nav-plant-funcationalities-tab"
                  role="tabpanel"
                  aria-labelledby="nav-plant-funcationalities-tab"
                >
                  <PlantFunctionalities
                    plantId={plantId}
                    plantFunctionalities={plantFunctionalities}
                    showFunctionalityForm={showFunctionalityForm}
                  />
                </div>
                <div
                  className={`tab-pane fade ${
                    activeLeftMenu === 'nav-plant-preparations'
                      ? 'show active'
                      : 'tab-pane fade'
                  }`}
                  id="nav-plant-preparations-tab"
                  role="tabpanel"
                  aria-labelledby="nav-plant-preparations-tab"
                >
                  <PlantExtract
                    plantId={plantId}
                    plantExtractions={plantExtractions}
                  />
                  <PlantProperties
                    plantId={plantId}
                    plantExtractions={plantExtractions}
                    readOnly={false}
                  />
                </div>
                <div
                  className={`tab-pane fade ${
                    activeLeftMenu === 'nav-lab-validation'
                      ? 'show active'
                      : 'tab-pane fade'
                  }`}
                  id="nav-lab-validation-tab"
                  role="tabpanel"
                  aria-labelledby="nav-lab-validation-tab"
                >
                  <SamplesLabValidation
                    plantId={plantId}
                    labSamples={labSamples}
                  />
                </div>
                <div
                  className={`tab-pane fade ${
                    activeLeftMenu === 'nav-activity-log'
                      ? 'show active'
                      : 'tab-pane fade'
                  }`}
                  id="nav-activity-log-tab"
                  role="tabpanel"
                  aria-labelledby="nav-activity-log-tab"
                >
                  {PLANT_LOG_PERMISSION.some((v) => authRoles?.includes(v)) && (
                    <PlantLog plantId={plantId} />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {isShowConfirmModel && (
        <ConfirmModal
          isShowModal={true}
          handleCancel={handleCancelModal}
          handleConfirm={handleConfirmModal}
          message={
            currentModal == 'markReworkPending'
              ? PLANT_MSG.MARK_REWORK_PENDING
              : PLANT_MSG.MARK_COMPLETE
          }
        />
      )}
    </section>
  );
};
export default PlantWrapper;
