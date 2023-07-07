import DataGrid from '../DataGrid';
import { ADDITIVE_REPLACEMENT_GRID_SETTINGS } from '../../utils/constants';
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  deleteAdditivePlantReplacement,
  getReplacementGridData,
  updateReplacementTags,
} from '../../slices/additiveDetail';
import { useEffect, useState } from 'react';
import ConfirmModal from '../ConfirmModal';
import ReplacementTagging from './ReplacementTagging';
import { GridRow, LookUp } from '../../utils/types';
import { hideOverlay, showOverlay } from '../../slices/Overlay';

interface PriorReplacementsProps {
  additiveId: number;
  additivePlantReplacementTagging: number;
}

const PriorReplacements = ({ additiveId }: PriorReplacementsProps) => {
  const dispatch = useAppDispatch();
  const {
    replacementGridData,
    productCategoryLookUp,
    foodCategoryLookUp,
    additiveFunctionalityName,
  } = useAppSelector((state) => state.additiveDetail);
  const [isShowConfirmModel, setShowConfirmModel] = useState(false);
  const [additiveReplacementId, setAdditiveReplacementId] = useState(0);
  const [showReplacementTagging, setShowReplacementTagging] = useState(false);
  const [comment, setComment] = useState<string>('');
  const [status, setStatus] = useState<string | number>('');
  const [replacementType, setReplacementType] = useState<string | number>('');
  const [selectedFoodCategory, setSelectedFoodCategory] = useState<LookUp[]>(
    []
  );
  const [selectedProductCategory, setSelectedProductCategory] = useState<
    LookUp[]
  >([]);
  useEffect(() => {
    dispatch(getReplacementGridData(additiveId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveId]);
  const handleReplacementView = (rowItem: {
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
    (async () => {
      dispatch(showOverlay());
      await setShowConfirmModel(false);
      await dispatch(
        deleteAdditivePlantReplacement(additiveReplacementId, () => {
          dispatch(getReplacementGridData(additiveId));
        })
      );
      await dispatch(hideOverlay());
    })();
  };
  const handleCancelModal = () => {
    setShowConfirmModel(false);
    setShowReplacementTagging(false);
  };

  const handleRowEdit = (rowItem: GridRow) => {
    setSelectedProductCategory([]);
    setSelectedFoodCategory([]);
    setAdditiveReplacementId(+rowItem.id);
    setShowReplacementTagging(true);
    setComment(rowItem.data.comment.label ? rowItem.data.comment.label : '');
    setStatus(rowItem.data.status.value ? +rowItem.data.status.value : '');
    setReplacementType(
      rowItem.data.replacementType.value
        ? +rowItem.data.replacementType.value
        : ''
    );
  };
  const handleDoneModal = () => {
    (async () => {
      dispatch(showOverlay());
      await dispatch(
        updateReplacementTags(
          additiveId,
          additiveReplacementId,
          selectedFoodCategory,
          selectedProductCategory,
          comment,
          replacementType,
          status,
          () => {
            setShowReplacementTagging(false);
          }
        )
      );
      await dispatch(getReplacementGridData(additiveId));
      await dispatch(hideOverlay());
    })();
  };
  return (
    <>
      <div className="subHeading">
        <h2>
          Prior Replacements
          <span>( Functionality - {additiveFunctionalityName} )</span>{' '}
        </h2>
      </div>
      {/* {additivePlantReplacementTagging ? (
        
      ) : (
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
          onIconEdit={handleRowEdit}
          onIconView={handleReplacementView}
          onRowClick={handleRowEdit}
        />
      )} */}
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
        //onIconEdit={handleRowEdit}
        onRowClick={handleRowEdit}
        onIconView={handleReplacementView}
      />

      {isShowConfirmModel && (
        <ConfirmModal
          isShowModal={true}
          handleCancel={handleCancelModal}
          handleConfirm={handleConfirmModal}
          message={'Are you sure do you want to delete ?'}
        />
      )}
      {showReplacementTagging && (
        <ReplacementTagging
          showReplacementTagging={showReplacementTagging}
          additiveId={additiveId}
          additiveReplacementId={additiveReplacementId}
          productCategoryLookUp={productCategoryLookUp}
          foodCategoryLookUp={foodCategoryLookUp}
          handleDoneModal={handleDoneModal}
          handleCancel={handleCancelModal}
          setSelectedFoodCategory={setSelectedFoodCategory}
          setSelectedProductCategory={setSelectedProductCategory}
          selectedProductCategory={selectedProductCategory}
          selectedFoodCategory={selectedFoodCategory}
          setComment={setComment}
          comment={comment}
          setReplacementType={setReplacementType}
          replacementType={replacementType}
          setStatus={setStatus}
          status={status}
        />
      )}
    </>
  );
};

export default PriorReplacements;
