import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  ADDITIVE_DETAIL_TABS,
  TASK_STATUS,
  TASK_REWORK_PERMISSION,
  MARK_COMPLETE_ALLOWED,
} from '../../utils/constants';
import { SERVICE_STATUS } from '../../utils/types';
import ImageLoader from '../ImageLoader';
import TabPaneGrid from '../TabPaneGrid';
import {
  updateAdditiveStatus,
  updateReworkAdditiveStatus,
} from '../../slices/additiveDetail';
import { useState } from 'react';
import ConfirmModal from '../ConfirmModal';
import { ADDITIVE_MSG } from '../../utils/messages';
interface AdditiveDetailProps {
  additiveId: number;
}

const AdditiveDetail = ({ additiveId }: AdditiveDetailProps) => {
  const dispatch = useAppDispatch();
  const progressStatus = useAppSelector((state) => state.additiveDetail.status);
  const authRoles = useAppSelector((state) => state.auth.authRolesLabel);
  const { additiveStatus, additiveName } = useAppSelector(
    (state) => state.additiveDetail
  );
  const [isShowConfirmModel, setShowConfirmModel] = useState(false);
  const [isSaveBtnClick, setSaveBtnClick] = useState(false);
  const [currentModal, setCurrentModal] = useState('');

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

  return (
    <>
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
                        onClick={() => handleCurrentModel('markReworkPending')}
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
                <button className="nav-link active" id="nav-home-tab" data-bs-toggle="tab" data-bs-target="#nav-home" type="button" role="tab" aria-controls="nav-home" aria-selected="true">Home</button>
                <button className="nav-link" id="nav-profile-tab" data-bs-toggle="tab" data-bs-target="#nav-profile" type="button" role="tab" aria-controls="nav-profile" aria-selected="false">Profile</button>
                <button className="nav-link" id="nav-contact-tab" data-bs-toggle="tab" data-bs-target="#nav-contact" type="button" role="tab" aria-controls="nav-contact" aria-selected="false">Contact</button>
              </div>
            </nav>
          </div>
          <div className="fixed-right-panel">
            <div className="additiveDetails-tabs">
              <div className="tab-content" id="nav-tabContent">
                <div className="tab-pane plantsTabs-inner fade show active" id="home" role="tabpanel" aria-labelledby="home-tab">                
                  <TabPaneGrid
                    tabList={ADDITIVE_DETAIL_TABS}
                    activeTab="additiveDetail"
                    dataID={additiveId}
                  />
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
              ? ADDITIVE_MSG.MARK_REWORK_PENDING
              : ADDITIVE_MSG.MARK_COMPLETE
          }
        />
      )}
    </>
  );
};
export default AdditiveDetail;
