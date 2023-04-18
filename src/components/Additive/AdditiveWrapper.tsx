import { Link, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { useEffect, useState } from 'react';

import {
  getReplacementGridData,
  getSynonyms,
  getTabPropsValues,
  getLanguagesLookUp,
  searchPlantsReplacementSuggestion,
  getReplacementGroupGridData,
  getProductCategoriesLookUp,
  getFoodCategoriesLookUp,
  getFoodAnayserSettings,
  updateReworkAdditiveStatus,
  updateAdditiveStatus,
} from '../../slices/additiveDetail';
import PlantReplacement from './PlantReplacement';
import AdditiveSynonyms from './AdditiveSynonyms';
import AdditiveLog from './AdditiveLog';
import {
  ADDITIVE_DETAIL_TABS,
  ADDITIVE_LEFT_MENU,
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

const AdditiveWrapper = () => {
  const dispatch = useAppDispatch();
  const additiveId = +(useParams().additiveId || 0);
  const progressStatus = useAppSelector((state) => state.additiveDetail.status);
  const authRoles = useAppSelector((state) => state.auth.authRolesLabel);
  const { additiveStatus, additiveName } = useAppSelector(
    (state) => state.additiveDetail
  );
  const [isShowConfirmModel, setShowConfirmModel] = useState(false);
  const [isSaveBtnClick, setSaveBtnClick] = useState(false);
  const [currentModal, setCurrentModal] = useState('');
  const [activeLeftMenu, setActiveLeftMenu] = useState('additive-details');
  useEffect(() => {
    (async () => {
      dispatch(getTabPropsValues('additiveDetail', additiveId));
      dispatch(getLanguagesLookUp());
      dispatch(getProductCategoriesLookUp());
      dispatch(getFoodCategoriesLookUp());
      dispatch(getFoodAnayserSettings());
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveId]);
  const { additiveFunctionality, projectSettings } = useAppSelector(
    (state) => state.additiveDetail
  );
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
  const handleLeftMenuClick = (leftMenuId: string) => {
    setActiveLeftMenu(leftMenuId);
    if (leftMenuId === 'additive-synonyms') {
      console.log(leftMenuId);
      dispatch(getSynonyms(additiveId));
    } else if (leftMenuId === 'replacements-suggestions') {
      dispatch(searchPlantsReplacementSuggestion(additiveId, {}));
    } else if (leftMenuId === 'prior-replacements') {
      dispatch(getReplacementGridData(additiveId));
    } else if (leftMenuId === 'replacement-groups') {
      dispatch(getReplacementGroupGridData(additiveId));
    }
  };
  const renderTab = () => {
    if (activeLeftMenu === 'additive-details') {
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
        />
      );
    } else if (
      ADDITIVE_LOG_PERMISSION.some((v) => authRoles?.includes(v)) &&
      activeLeftMenu === 'activity-log'
    ) {
      return <AdditiveLog additiveId={additiveId} />;
    }
  };
  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <div className="row">
          <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
            <div className="top-breadcrumb-header">
              <ul className="breadcrumb-div">
                <li>
                  <Link to="/additives">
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
                    {additiveStatus != TASK_STATUS.Unassigned &&
                      additiveStatus != TASK_STATUS.Rework_Pending &&
                      TASK_REWORK_PERMISSION.some((v) =>
                        authRoles?.includes(v)
                      ) && (
                        <button
                          className="btn btnNormal"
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
                  {ADDITIVE_LEFT_MENU.map(({ ID, LABEL }) => {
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
                    activeLeftMenu === 'additive-details'
                      ? `tab-pane plantsTabs-inner fade active show`
                      : `tab-pane fade active show`
                  }
                  role="tabpanel"
                >
                  {renderTab()}
                </div>
              </div>
            </div>
            {/* <div className="fixed-right-panel">
            <div className="additiveDetails-tabs">
              <div className="tab-content" id="nav-tabContent">
                <div
                  className="tab-pane plantsTabs-inner fade show active"
                  id="home"
                  role="tabpanel"
                  aria-labelledby="home-tab"
                >
                  <TabPaneGrid
                    tabList={ADDITIVE_DETAIL_TABS}
                    activeTab="additiveDetail"
                    dataID={additiveId}
                  />
                </div>
              </div>
            </div>
          </div> */}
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
