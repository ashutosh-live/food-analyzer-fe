import DataGrid, { computeFilters } from '../DataGrid';
import { ADDITIVE_REPLACEMENT_GRID_SETTINGS } from '../../utils/additive';
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  deleteAdditivePlantReplacement,
  getReplacementGridData,
  getReplacementsFilters,
  updateReplacementTags,
} from '../../slices/additiveDetail';
import { useEffect, useState } from 'react';
import ConfirmModal from '../ConfirmModal';
import ReplacementTagging from './ReplacementTagging';
import {
  FoodCategoryLookUp,
  GRID_FILTER_TYPE,
  GridRow,
  ProductCategoryLookUp,
  SORT_ORDER,
} from '../../utils/types';
import { hideOverlay, showOverlay } from '../../slices/Overlay';
import PlantPreview from './PlantPreview';

interface PriorReplacementsProps {
  additiveId: number;
  additivePlantReplacementTagging: number;
  functionality: number;
  functionalityName: string;
}
const getGridFilterSelection = ({
  page = 1,
  sortKey = null,
  sortOrder = SORT_ORDER.NONE,
  searchString = '',
  selectedFilters = {},
  searchColumnList = computeFilters(
    ADDITIVE_REPLACEMENT_GRID_SETTINGS.filterList
  ).searchColumnList,
}) => {
  const filters = {
    page,
    ...(ADDITIVE_REPLACEMENT_GRID_SETTINGS.limit
      ? { limit: ADDITIVE_REPLACEMENT_GRID_SETTINGS.limit }
      : {}),
    ...(sortKey ? { sortKey, sortOrder } : {}),
    ...(searchString !== ''
      ? {
          searchColumnList: searchColumnList.map(({ id }) => id),
          searchString,
        }
      : {}),
    ...Object.keys(selectedFilters).reduce((acc, filterKey) => {
      const { type: filterType, value: filterVal } = selectedFilters[filterKey];
      if (filterType === GRID_FILTER_TYPE.SELECT) {
        return filterVal ? { ...acc, [filterKey]: filterVal.value } : acc;
      }
      return filterVal.start && filterVal.end
        ? {
            ...acc,
            [filterKey]: `${filterVal.start}-${filterVal.end}`,
          }
        : acc;
    }, {}),
  };
  return filters;
};
const PriorReplacements = ({
  additiveId,
  functionality,
  functionalityName,
}: PriorReplacementsProps) => {
  const dispatch = useAppDispatch();
  const {
    replacementGridData,
    productCategoryLookUp,
    foodCategoryLookUp,
    additiveFunctionalityName,
    replacementFilterOptions,
  } = useAppSelector((state) => state.additiveDetail);
  const [isShowConfirmModel, setShowConfirmModel] = useState(false);
  const [additiveReplacementId, setAdditiveReplacementId] = useState(0);
  const [plantId, setPlantId] = useState(0);
  const [plantExtractionId, setPlantExtractionId] = useState(0);
  const [selectedRowDetails, setSelectedRowDetails] = useState({});
  const [showReplacementTagging, setShowReplacementTagging] = useState(false);
  const [comment, setComment] = useState<string>('');
  const [status, setStatus] = useState<string | number>('');
  const [replacementType, setReplacementType] = useState<string | number>('');
  const [showPlantDetail, setShowPlantDetail] = useState(false);
  const [selectedFoodCategory, setSelectedFoodCategory] = useState<
    FoodCategoryLookUp[]
  >([]);
  const [selectedProductCategory, setSelectedProductCategory] = useState<
    ProductCategoryLookUp[]
  >([]);
  const dataGridSelections =
    useAppSelector(
      (state) => state.dataGrid[ADDITIVE_REPLACEMENT_GRID_SETTINGS.dataGridID]
    ) || {};

  useEffect(() => {
    dispatch(
      getReplacementGridData(
        additiveId,
        getGridFilterSelection(dataGridSelections)
      )
    );
    dispatch(getReplacementsFilters());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveId]);
  const handleReplacementView = (rowItem: {
    id: number | string;
    data: object;
  }) => {
    setShowPlantDetail(true);
    setPlantId(rowItem.data.plantName.value);
    setPlantExtractionId(rowItem.data.preparation.value);
    setSelectedRowDetails(rowItem.data);
    //window.open(`/plants/${rowItem.data.plantName.value}`, '_blank');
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
          dispatch(
            getReplacementGridData(
              additiveId,
              getGridFilterSelection(dataGridSelections)
            )
          );
        })
      );
      await dispatch(hideOverlay());
    })();
  };
  const handleCancelModal = () => {
    setShowConfirmModel(false);
    setShowReplacementTagging(false);
    setShowPlantDetail(false);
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
      dispatch(
        getReplacementGridData(
          additiveId,
          getGridFilterSelection(dataGridSelections)
        )
      );
      dispatch(getReplacementsFilters());
      await dispatch(hideOverlay());
    })();
  };
  const handleGridAttrChange = (val: any) => {
    dispatch(getReplacementGridData(additiveId, getGridFilterSelection(val)));
  };
  return (
    <>
      {/* <div className="subHeading">
        <h2>
          Prior Replacements
          <span>( Functionality - {additiveFunctionalityName} )</span>{' '}
        </h2>
      </div> */}
      <DataGrid
        dataGridSettings={{
          ...ADDITIVE_REPLACEMENT_GRID_SETTINGS,
          showTitle: true,
          title: `Prior Replacements (Functionality - ${
            additiveFunctionalityName ? additiveFunctionalityName : ''
          } )`,
        }}
        gridData={{
          ...replacementGridData,
          totalResultCount: replacementGridData.totalResultCount,
          page: replacementGridData.page - 1,
        }}
        filterOptionsMap={replacementFilterOptions}
        onAttrChange={handleGridAttrChange}
        onIconDelete={handleRowDelete}
        onIconEdit={handleRowEdit}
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
      {showPlantDetail && (
        <PlantPreview
          plantId={plantId}
          plantExtractionId={plantExtractionId}
          showPlantDetail={showPlantDetail}
          selectedRowDetails={selectedRowDetails}
          handleCancel={handleCancelModal}
          functionality={functionality}
          functionalityName={functionalityName}
        />
      )}
    </>
  );
};

export default PriorReplacements;
