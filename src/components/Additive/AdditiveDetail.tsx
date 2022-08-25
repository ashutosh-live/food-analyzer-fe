import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  ADDITIVE_DETAIL_TABS,
  TASK_STATUS,
  ROLES,
  TASK_REWORK_PERMISSION,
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
    setSaveBtnClick(false);
    setShowConfirmModel(false);
    dispatch(updateAdditiveStatus(additiveId));
  };
  const handleReworkPending = () => {
    dispatch(updateReworkAdditiveStatus(additiveId));
  };

  return (
    <>
      <div className="row">
        <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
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
        </div>
        <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
          <div className="main-title">
            <h1>{additiveName}</h1>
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
                  {additiveStatus != TASK_STATUS.Unassigned &&
                    additiveStatus != TASK_STATUS.Completed && (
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
        <div className="additiveDetails-tabs">
          <TabPaneGrid
            tabList={ADDITIVE_DETAIL_TABS}
            activeTab="additiveDetail"
            dataID={additiveId}
          />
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
