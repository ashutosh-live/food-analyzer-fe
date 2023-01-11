import { useState } from 'react';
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
} from '../../slices/additiveDetail';

interface ReplacementGroupsProp {
  additiveId: number;
  functionality: number;
}

const ReplacementGroups = ({
  additiveId,
  functionality,
}: ReplacementGroupsProp) => {
  const dispatch = useAppDispatch();

  const [isShowAddReplacement, setIsShowAddReplacement] = useState(false);
  const [isShowConfirmModel, setShowConfirmModel] = useState(false);
  const [currentEditGroup, setCurrentEditGroup] = useState<object>({});
  const [groupId, setGroupId] = useState<number>(0);
  const { replacementGroupGridData } = useAppSelector(
    (state) => state.additiveDetail
  );

  const handleToggle = () => {
    setShowConfirmModel(!isShowConfirmModel);
    setIsShowAddReplacement(!isShowAddReplacement);
  };

  const handleCancelModal = () => {
    setIsShowAddReplacement(false);
    setShowConfirmModel(false);
  };

  const handleRowClick = (rowItem: {
    id: number | string;
    data: { plantName: { value: number; label: string } };
  }) => {
    console.log('-----', rowItem.data.plantName.value);
    setIsShowAddReplacement(true);
    //window.open(`/plants/${rowItem.data.plantName.value}`, '_blank');
  };

  const handleRowEdit = (rowItem: GridRow) => {
    setIsShowAddReplacement(true);
    setCurrentEditGroup(rowItem.data);
  };

  const handleRowDelete = (rowItem: { id: number | string }) => {
    setShowConfirmModel(true);
    setGroupId(+rowItem.id);
    console.log(rowItem.id);
  };

  const handleConfirmModal = () => {
    setShowConfirmModel(false);
    dispatch(
      deleteAdditivePlantReplacementGroup(additiveId, groupId, () => {
        dispatch(getReplacementGroupGridData(additiveId));
        setGroupId(0);
      })
    );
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
            onIconPlus={handleRowClick}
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
          productAdditivePicklist={[]}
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
    </div>
  );
};
export default ReplacementGroups;
