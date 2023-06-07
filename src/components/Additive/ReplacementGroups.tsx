import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import ImageLoader from '../ImageLoader';
import { GridRow } from '../../utils/types';
import { ADDITIVE_REPLACEMENT_GROUPS_SETTING } from '../../utils/constants';
import DataGrid from '../DataGrid';
import AddReplacementGroup from './AddReplacementGroup';
import ConfirmModal from '../ConfirmModal';
import {
  deleteAdditivePlantReplacementGroup,
  getReplacementGroupGridData,
  getReplacementGroupLogData,
  getReplacementGroupLogTagsData,
  setDefaultStateForProperties,
} from '../../slices/additiveDetail';
import ReplacementGroupLogsModal from './ReplacementGroupLogs';
import ReplacementGroupProperties from './ReplacementGroupProperties';
import { hideOverlay, showOverlay } from '../../slices/Overlay';

interface ReplacementGroupsProp {
  additiveId: number;
  functionality: number;
}

const ReplacementGroups = ({
  additiveId,
  functionality,
}: ReplacementGroupsProp) => {
  const dispatch = useAppDispatch();
  const [isShowConfirmModel, setShowConfirmModel] = useState(false);
  const [isShowAddReplacement, setIsShowAddReplacement] = useState(false);
  const [isShowAddProperties, setIsShowAddProperties] = useState(false);
  const [isShowAddLog, setIsShowAddLog] = useState(false);
  const [currentEditGroup, setCurrentEditGroup] = useState<GridRow>();
  const [groupId, setGroupId] = useState<number>(0);
  const { replacementGroupGridData, replacementGroupLogData } = useAppSelector(
    (state) => state.additiveDetail
  );
  useEffect(() => {
    dispatch(getReplacementGroupGridData(additiveId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveId]);
  const handleToggle = () => {
    setShowConfirmModel(false);
    setIsShowAddLog(false);
    setIsShowAddProperties(false);
    setIsShowAddReplacement(!isShowAddReplacement);
    setCurrentEditGroup({});
  };

  const handleCancelModal = () => {
    setIsShowAddReplacement(false);
    setShowConfirmModel(false);
    setIsShowAddLog(false);
    setIsShowAddProperties(false);
    dispatch(setDefaultStateForProperties());
  };

  const handleRowPlus = (rowItem: GridRow) => {
    setCurrentEditGroup(rowItem);
    setIsShowAddLog(true);
    dispatch(getReplacementGroupLogData(additiveId, +rowItem.id));
    dispatch(getReplacementGroupLogTagsData());
  };

  const handleRowEdit = (rowItem: GridRow) => {
    setIsShowAddReplacement(true);
    setCurrentEditGroup(rowItem);
  };

  const handleRowDelete = (rowItem: { id: number | string }) => {
    setShowConfirmModel(true);
    setGroupId(+rowItem.id);
  };

  const handleConfirmModal = () => {
    (async () => {
      dispatch(showOverlay());
      await setShowConfirmModel(false);
      await dispatch(
        deleteAdditivePlantReplacementGroup(additiveId, groupId, () => {
          dispatch(getReplacementGroupGridData(additiveId));
          setGroupId(0);
        })
      );
      await dispatch(hideOverlay());
    })();
  };
  const handleRowProperties = (rowItem: GridRow) => {
    setIsShowAddProperties(true);
    setGroupId(+rowItem.id);
  };
  return (
    <div className="row">
      <div className="plantsParts-container">
        <div className="add-functionalities">
          <div className="small-title">
            <h2>Replacement Groups</h2>
            {!isShowAddReplacement && (
              <Link to="#" className="addBtn" onClick={handleToggle}>
                <span>
                  <ImageLoader className="imgFirst img-fluid" name="plus.svg" />
                  <ImageLoader
                    className="imghover img-fluid"
                    name="plus-green.svg"
                  />
                </span>
              </Link>
            )}
          </div>
          <DataGrid
            dataGridSettings={{
              ...ADDITIVE_REPLACEMENT_GROUPS_SETTING,
              limit: replacementGroupGridData.totalResultCount,
              showResult: false,
            }}
            gridData={{
              ...replacementGroupGridData,
              totalResultCount: replacementGroupGridData.totalResultCount,
            }}
            onIconPlus={handleRowPlus}
            onIconView={handleRowProperties}
            onIconEdit={handleRowEdit}
            onIconDelete={handleRowDelete}
          />
        </div>
      </div>
      {isShowAddReplacement && (
        <AddReplacementGroup
          isShowAddReplacement={isShowAddReplacement}
          title={'Create Replacement Group'}
          additiveId={additiveId}
          currentEditGroup={currentEditGroup}
          handleCancel={handleCancelModal}
          functionality={functionality}
        />
      )}
      {isShowConfirmModel && (
        <ConfirmModal
          isShowModal={isShowConfirmModel}
          handleCancel={handleCancelModal}
          handleConfirm={handleConfirmModal}
          message={'Are you sure do you want to delete ?'}
        />
      )}
      {isShowAddLog && (
        <ReplacementGroupLogsModal
          isShowAddLog={isShowAddLog}
          additiveId={additiveId}
          functionality={functionality}
          currentEditGroup={currentEditGroup}
          handleCancel={handleCancelModal}
          replacementGroupLogData={replacementGroupLogData}
          replacementGroupGridData={replacementGroupGridData}
        />
      )}
      {isShowAddProperties && (
        <ReplacementGroupProperties
          isShowAddProperties={isShowAddProperties}
          title={'Replacement Group Properties'}
          groupId={groupId}
          handleCancel={handleCancelModal}
          functionality={functionality}
        />
      )}
    </div>
  );
};
export default ReplacementGroups;
