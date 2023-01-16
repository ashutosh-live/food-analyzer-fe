import DataGrid from '../DataGrid';
import { ADDITIVE_REPLACEMENT_GRID_SETTINGS } from '../../utils/constants';
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  deleteAdditivePlantReplacement,
  getAdditiveReplacementTags,
  getReplacementGridData,
  updateReplacementTags,
} from '../../slices/additiveDetail';
import { useState } from 'react';
import ConfirmModal from '../ConfirmModal';
import ReplacementTagging from './ReplacementTagging';
import { LookUp } from '../../utils/types';

interface PriorReplacementsProps {
  additiveId: number;
  additivePlantReplacementTagging: number;
}

const PriorReplacements = ({
  additiveId,
  additivePlantReplacementTagging,
}: PriorReplacementsProps) => {
  const dispatch = useAppDispatch();
  const { replacementGridData, productCategoryLookUp, foodCategoryLookUp } =
    useAppSelector((state) => state.additiveDetail);
  const [isShowConfirmModel, setShowConfirmModel] = useState(false);
  const [additiveReplacementId, setAdditiveReplacementId] = useState(0);
  const [showReplacementTagging, setShowReplacementTagging] = useState(false);
  const [selectedFoodCategory, setSelectedFoodCategory] = useState<LookUp[]>(
    []
  );
  const [selectedProductCategory, setSelectedProductCategory] = useState<
    LookUp[]
  >([]);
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
    setShowReplacementTagging(false);
  };

  const handleRowPlus = (rowItem: { id: number | string }) => {
    setSelectedProductCategory([]);
    setSelectedFoodCategory([]);
    setAdditiveReplacementId(+rowItem.id);
    setShowReplacementTagging(true);
    // dispatch(
    //   getAdditiveReplacementTags(
    //     additiveId,
    //     additiveReplacementId,
    //     (replacementTagDt: any) => {
    //       console.log(replacementTagDt);
    //       setShowReplacementTagging(true);
    //       replacementTagDt.productCategory &&
    //         replacementTagDt.productCategory.length > 0 &&
    //         setSelectedProductCategory(
    //           productCategoryLookUp.filter((obj) =>
    //             replacementTagDt.productCategory.includes(obj.value)
    //           )
    //         );
    //       replacementTagDt.foodCategory &&
    //         replacementTagDt.foodCategory.length > 0 &&
    //         setSelectedFoodCategory(
    //           foodCategoryLookUp.filter((obj) =>
    //             replacementTagDt.foodCategory.includes(obj.value)
    //           )
    //         );
    //     }
    //   )
    // );
  };
  const handleDoneModal = () => {
    dispatch(
      updateReplacementTags(
        additiveId,
        additiveReplacementId,
        selectedFoodCategory,
        selectedProductCategory,
        () => {
          setShowReplacementTagging(false);
        }
      )
    );
  };
  console.log(selectedFoodCategory);
  return (
    <>
      <div className="subHeading">
        <h2>Prior Replacements</h2>
      </div>
      {additivePlantReplacementTagging ? (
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
          onIconPlus={handleRowPlus}
          onIconEdit={handleRowClick}
        />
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
          onIconEdit={handleRowClick}
        />
      )}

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
        />
      )}
    </>
  );
};

export default PriorReplacements;
