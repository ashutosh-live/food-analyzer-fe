import DataGrid from '../DataGrid';
import { ADDITIVE_REPLACEMENT_GRID_SETTINGS } from '../../utils/constants';
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  deleteAdditivePlantReplacement,
  getReplacementGridData,
} from '../../slices/additiveDetail';
import { useState } from 'react';
import ConfirmModal from '../ConfirmModal';

interface PriorReplacementsProps {
  additiveId: number;
}

const PriorReplacements = ({ additiveId }: PriorReplacementsProps) => {
  const dispatch = useAppDispatch();
  const { replacementGridData } = useAppSelector(
    (state) => state.additiveDetail
  );
  const [isShowConfirmModel, setShowConfirmModel] = useState(false);
  const [additiveReplacementId, setAdditiveReplacementId] = useState(0);
  const handleRowClick = (rowItem: {
    id: number | string;
    data: { plantName: { value: number; label: string } };
  }) => {
    window.open(`/plants/${rowItem.data.plantName.value}`, '_blank');
  };

  const handleRowDelete = (rowItem: { id: number | string }) => {
    setShowConfirmModel(true);
    setAdditiveReplacementId(+rowItem.id);
  };
  const handleConfirmModal = () => {
    setShowConfirmModel(false);
    dispatch(
      deleteAdditivePlantReplacement(additiveReplacementId, () => {
        dispatch(getReplacementGridData(additiveId));
      })
    );
  };
  const handleCancelModal = () => {
    setShowConfirmModel(false);
  };
  return (
    <>
      <div className="subHeading">
        <h2>Prior Replacements</h2>
      </div>
      <DataGrid
        dataGridSettings={{
          ...ADDITIVE_REPLACEMENT_GRID_SETTINGS,
          limit: replacementGridData.totalResultCount,
          showResult: false,
        }}
        gridData={{
          ...replacementGridData,
          totalResultCount: replacementGridData.totalResultCount,
        }}
        onIconDelete={handleRowDelete}
        onIconView={handleRowClick}
        onIconEdit={handleRowClick}
      />
      {isShowConfirmModel && (
        <ConfirmModal
          isShowModal={true}
          handleCancel={handleCancelModal}
          handleConfirm={handleConfirmModal}
          message={'Are you sure do you want to delete ?'}
        />
      )}
    </>
  );
};

export default PriorReplacements;
