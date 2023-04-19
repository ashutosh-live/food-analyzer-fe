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
  PLANT_LEFT_MENU,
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
  const [activeLeftMenu, setActiveLeftMenu] = useState('plant-details');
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
    if (leftMenuId === 'plant-funcationalities') {
      dispatch(getPlantFunctionalities(plantId));
      setShowFunctionalityForm(false);
    } else if (
      leftMenuId === 'plant-sustainability' ||
      leftMenuId === 'plant-ayurveda' ||
      leftMenuId === 'plant-details'
    ) {
      setShowFunctionalityForm(false);
    } else if (leftMenuId === 'plant-preparations') {
      dispatch(getPlantExtractions(plantId));
      setShowFunctionalityForm(false);
    } else if (leftMenuId === 'lab-validation') {
      dispatch(getLabSamplesByPlantId(plantId));
      setShowFunctionalityForm(false);
    } else if (leftMenuId === 'activity-log') {
      dispatch(getPlantActivityLogs(plantId));
    } else if (leftMenuId === 'plant-details') {
      getPlantData(plantId, () => {});
    }
  };
  const renderTab = () => {
    if (activeLeftMenu === 'plant-details') {
      return (
        <TabPaneGrid
          tabList={PLANT_DETAIL_TABS}
          activeTab="plantDetail"
          dataID={plantId}
          plantExtractionId={0}
        />
      );
    } else if (activeLeftMenu === 'plant-funcationalities') {
      return (
        <PlantFunctionalities
          plantId={plantId}
          plantFunctionalities={plantFunctionalities}
          showFunctionalityForm={showFunctionalityForm}
        />
      );
    } else if (activeLeftMenu === 'plant-preparations') {
      return (
        <>
          <PlantExtract plantId={plantId} plantExtractions={plantExtractions} />
          <PlantProperties
            plantId={plantId}
            plantExtractions={plantExtractions}
            readOnly={false}
          />
        </>
      );
    } else if (activeLeftMenu === 'lab-validation') {
      return <SamplesLabValidation plantId={plantId} labSamples={labSamples} />;
    } else if (
      PLANT_LOG_PERMISSION.some((v) => authRoles?.includes(v)) &&
      activeLeftMenu === 'activity-log'
    ) {
      return <PlantLog plantId={plantId} />;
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
          <div className="full-left-panel-tabs">
            <div className="fixed-left-panel">
              <nav>
                <div className="nav nav-tabs" id="nav-tab" role="tablist">
                  {PLANT_LEFT_MENU.map(({ ID, LABEL }) => {
                    return (
                      <button
                        key={ID}
                        className={`nav-link ${
                          activeLeftMenu === ID ? 'active' : ''
                        }`}
                        id={`nav-${ID}-tab`}
                        data-bs-toggle="tab"
                        data-bs-target={`#nav-${ID}`}
                        type="button"
                        role="tab"
                        aria-controls="nav-home"
                        aria-selected="true"
                        onClick={() => handleLeftMenuClick(ID)}
                      >
                        {LABEL}
                      </button>
                    );
                  })}
                </div>
              </nav>
            </div>
            <div className="fixed-right-panel">
              <div className="tab-content" id="nav-tabContent">
                <div
                  className={
                    activeLeftMenu === 'plant-details'
                      ? `tab-pane plantsTabs-inner fade active show`
                      : `tab-pane fade active show`
                  }
                  role="tabpanel"
                >
                  {renderTab()}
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
