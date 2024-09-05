import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { useEffect, useState } from 'react';
import _ from 'lodash';
import {
  getTabPropsValues,
  getLanguagesLookUp,
  getProductCategoriesLookUp,
  getFoodCategoriesLookUp,
  getFoodAnayserSettings,
  updateReworkAdditiveStatus,
  updateAdditiveStatus,
  setLeftMenu,
} from '../../slices/additiveDetail';
import PlantReplacement from './PlantReplacement';
import AdditiveSynonyms from './AdditiveSynonyms';
import AdditiveLog from './AdditiveLog';
import {
  ADDITIVE_LOG_PERMISSION,
  MARK_COMPLETE_ALLOWED,
  TASK_REWORK_PERMISSION,
  TASK_STATUS,
} from '../../utils/constants';
import PriorReplacements from './PriorReplacements';
import ReplacementGroups from './ReplacementGroups';
import ImageLoader from '../ImageLoader';
import TabPaneGrid from '../TabPaneGrid';
import { SERVICE_STATUS } from '../../utils/types';
import ConfirmModal from '../ConfirmModal';
import { ADDITIVE_MSG } from '../../utils/messages';
import Internet from '../Internet';
import AdditiveAssignments from './AdditiveAssignments';
import {
  ADDITIVE_ALL_TABS,
  ADDITIVE_ANIMAL_TABS,
  ADDITIVE_DETAIL_TABS,
  ADDITIVE_LEFT_MENU,
  INGREDIENT_LEFT_MENU,
  ADDITIVE_ULTRA_TABS,
} from '../../utils/additive';

const AdditiveWrapper = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const additiveId = +(useParams().additiveId || 0);
  const leftTab = useParams().tab || '';
  const progressStatus = useAppSelector((state) => state.additiveDetail.status);
  const authRoles = useAppSelector((state) => state.auth.authRolesLabel);
  const {
    additiveStatus,
    additiveName,
    activeLeftMenu,
    isAnimalBased,
    isUltraprocessed,
  } = useAppSelector((state) => state.additiveDetail);
  const [isShowConfirmModel, setShowConfirmModel] = useState(false);
  const [isSaveBtnClick, setSaveBtnClick] = useState(false);
  const [currentModal, setCurrentModal] = useState('');

  let LEFT_MENU = ADDITIVE_LEFT_MENU;

  useEffect(() => {
    (async () => {
      leftTab
        ? dispatch(getTabPropsValues(leftTab, additiveId))
        : dispatch(getTabPropsValues('additiveDetail', additiveId));
      leftTab
        ? dispatch(setLeftMenu(leftTab))
        : dispatch(setLeftMenu('additive-details'));
      dispatch(getLanguagesLookUp());
      dispatch(getProductCategoriesLookUp());
      dispatch(getFoodCategoriesLookUp());
      dispatch(getFoodAnayserSettings());
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveId]);
  const { additiveFunctionality, projectSettings, additiveFunctionalityName } =
    useAppSelector((state) => state.additiveDetail);
  const additivePlantReplacementTagging = projectSettings.filter(
    (obj: any) =>
      obj.flag_name == 'additivePlantReplacementGrouping' && obj.flag_value == 1
  ).length;
  const handleConfirmModal = () => {
    setSaveBtnClick(false);
    setShowConfirmModel(false);
    currentModal == 'markReworkPending'
      ? handleReworkPending()
      : handleMarkComplete();
  };
  const handleCancelModal = () => {
    setShowConfirmModel(false);
  };
  const handleCurrentModel = (modal: string) => {
    setCurrentModal(modal);
    setShowConfirmModel(true);
  };
  const handleMarkComplete = () => {
    dispatch(updateAdditiveStatus(additiveId));
  };
  const handleReworkPending = () => {
    dispatch(updateReworkAdditiveStatus(additiveId));
  };
  if (!(isUltraprocessed == 0 && isAnimalBased == 0)) {
    LEFT_MENU = INGREDIENT_LEFT_MENU;
  }

  const renderTab = () => {
    if (
      activeLeftMenu === 'additive-details' &&
      isAnimalBased == 1 &&
      isUltraprocessed != 1
    ) {
      return (
        <TabPaneGrid
          tabList={ADDITIVE_ANIMAL_TABS}
          activeTab="additiveDetail"
          dataID={additiveId}
        />
      );
    } else if (
      activeLeftMenu === 'additive-details' &&
      isUltraprocessed == 1 &&
      isAnimalBased != 1
    ) {
      return (
        <TabPaneGrid
          tabList={ADDITIVE_ULTRA_TABS}
          activeTab="additiveDetail"
          dataID={additiveId}
        />
      );
    } else if (
      activeLeftMenu === 'additive-details' &&
      isUltraprocessed == 1 &&
      isAnimalBased == 1
    ) {
      return (
        <TabPaneGrid
          tabList={ADDITIVE_ALL_TABS}
          activeTab="additiveDetail"
          dataID={additiveId}
        />
      );
    } else if (
      activeLeftMenu === 'additive-details' &&
      isUltraprocessed == 0 &&
      isAnimalBased == 0
    ) {
      return (
        <TabPaneGrid
          tabList={ADDITIVE_DETAIL_TABS}
          activeTab="additiveDetail"
          dataID={additiveId}
        />
      );
    } else if (activeLeftMenu === 'additive-synonyms') {
      return <AdditiveSynonyms additiveId={additiveId} />;
    } else if (activeLeftMenu === 'replacements-suggestions') {
      return (
        <PlantReplacement
          additiveId={additiveId}
          functionality={additiveFunctionality}
          additivePlantReplacementTagging={additivePlantReplacementTagging}
          functionalityName={_.camelCase(
            additiveFunctionalityName
              ? additiveFunctionalityName.toLowerCase()
              : ''
          )}
        />
      );
    } else if (
      activeLeftMenu === 'replacement-groups' &&
      projectSettings.filter(
        (obj: any) =>
          obj.flag_name == 'additivePlantReplacementGrouping' &&
          obj.flag_value == 1
      ).length > 0
    ) {
      return (
        <ReplacementGroups
          additiveId={additiveId}
          functionality={additiveFunctionality}
        />
      );
    } else if (activeLeftMenu === 'prior-replacements') {
      return (
        <PriorReplacements
          additiveId={additiveId}
          additivePlantReplacementTagging={additivePlantReplacementTagging}
          functionality={additiveFunctionality}
          functionalityName={_.camelCase(
            additiveFunctionalityName
              ? additiveFunctionalityName.toLowerCase()
              : ''
          )}
        />
      );
    } else if (activeLeftMenu === 'internet') {
      return <Internet />;
    } else if (
      ADDITIVE_LOG_PERMISSION.some((v) => authRoles?.includes(v)) &&
      activeLeftMenu === 'activity-log'
    ) {
      return <AdditiveLog additiveId={additiveId} />;
    } else if (activeLeftMenu == 'additive-assignments') {
      return <AdditiveAssignments additiveId={additiveId} />;
    }
  };
  const handleBreadcrum = () => {
    dispatch(setLeftMenu('additive-details'));
    navigate(-1);
  };
  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <div className="row">
          <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
            <div className="top-breadcrumb-header">
              <ul className="breadcrumb-div">
                <li>
                  <Link to="#" onClick={() => handleBreadcrum()}>
                    <ImageLoader
                      className="imgFirst img-fluid"
                      name="home.svg"
                      alt=""
                      title=""
                    />
                  </Link>
                </li>
                <li>{additiveName}</li>
              </ul>
              <div className="rightPanel">
                <ul className="action-btn">
                  <li>
                    {(additiveStatus != TASK_STATUS.Unassigned ||
                      additiveStatus != TASK_STATUS.Rework_Pending) &&
                      TASK_REWORK_PERMISSION.some((v) =>
                        authRoles?.includes(v)
                      ) && (
                        <button
                          className={
                            MARK_COMPLETE_ALLOWED.includes(additiveStatus)
                              ? 'btn btnNormal'
                              : 'btn btnNormal active'
                          }
                          onClick={() =>
                            handleCurrentModel('markReworkPending')
                          }
                          disabled={
                            progressStatus === SERVICE_STATUS.INPROGRESS &&
                            !isSaveBtnClick
                          }
                        >
                          Rework Pending
                        </button>
                      )}
                  </li>
                  <li>
                    {MARK_COMPLETE_ALLOWED.includes(additiveStatus) && (
                      <button
                        className="btn btnNormal active"
                        onClick={() => handleCurrentModel('markComplete')}
                        disabled={
                          progressStatus === SERVICE_STATUS.INPROGRESS &&
                          !isSaveBtnClick
                        }
                      >
                        Mark complete
                      </button>
                    )}
                  </li>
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
                  {LEFT_MENU.map(({ ID, LABEL }) => {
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
                        onClick={() => dispatch(setLeftMenu(ID))}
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
                    activeLeftMenu === 'additive-details'
                      ? `tab-pane additivesTabs-inner fade active show`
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
        {isShowConfirmModel && (
          <ConfirmModal
            isShowModal={true}
            handleCancel={handleCancelModal}
            handleConfirm={handleConfirmModal}
            message={
              currentModal == 'markReworkPending'
                ? ADDITIVE_MSG.MARK_REWORK_PENDING
                : ADDITIVE_MSG.MARK_COMPLETE
            }
          />
        )}
      </div>
    </section>
  );
};

export default AdditiveWrapper;
