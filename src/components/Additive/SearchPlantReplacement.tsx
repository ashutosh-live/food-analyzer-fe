import { useEffect, useState } from 'react';
import PlantProperties from '../Plant/PlantProperties';
import { Link } from 'react-router-dom';

import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  FoodCategoryLookUp,
  GridRow,
  ProductCategoryLookUp,
} from '../../utils/types';
import DataGrid from '../DataGrid';
import { PLANT_FUNCTIONALITY_GRID_SETTINGS } from '../../utils/constants';
import {
  addReplacement,
  getPlantExtractionsByPlantPart,
  getPlantFunctionalitiesByFunctionality,
  getFoodCategoriesLookUp,
  getProductCategoriesLookUp,
  searchPlantsReplacementSuggestion,
} from '../../slices/additiveDetail';
import ReplacementTagging from './ReplacementTagging';
import { hideOverlay, showOverlay } from '../../slices/Overlay';
import { toastNotifyError } from '../../slices/toast';

interface SearchPlantReplacementProps {
  additiveId: number;
  plantId: number;
  plantName: string;
  functionality: number;
  plantFunctionalityId: number;
  extractionID: number;
  setPlantId: (plantId: number) => void;
  setSelectedValue: (inputText: string) => void;
  setExtractionID: (extractionID: number) => void;
  setPlantFunctionalityId: (plantFunctionalityId: number) => void;
  additivePlantReplacementTagging: number;
  functionalityName: string;
  preparationLength: number;
}
const SearchPlantReplacement = ({
  additiveId,
  plantId,
  plantName,
  functionality,
  plantFunctionalityId,
  extractionID,
  setPlantId,
  setSelectedValue,
  setExtractionID,
  setPlantFunctionalityId,
  additivePlantReplacementTagging,
  functionalityName,
  preparationLength,
}: SearchPlantReplacementProps) => {
  const dispatch = useAppDispatch();
  const [activeRowId, setActiveRowId] = useState('');
  const [showReplacementTagging, setShowReplacementTagging] = useState(false);
  const [selectedFoodCategory, setSelectedFoodCategory] = useState<
    FoodCategoryLookUp[]
  >([]);
  const [selectedProductCategory, setSelectedProductCategory] = useState<
    ProductCategoryLookUp[]
  >([]);
  const [comment, setComment] = useState<string>('');
  const [status, setStatus] = useState<string | number>('');
  const [replacementType, setReplacementType] = useState<string | number>('');

  useEffect(() => {
    dispatch(getPlantFunctionalitiesByFunctionality(plantId, functionality));
    dispatch(getProductCategoriesLookUp());
    dispatch(getFoodCategoriesLookUp());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);

  const {
    plantFunctionalities,
    plantExtractions,
    productCategoryLookUp,
    foodCategoryLookUp,
  } = useAppSelector((state) => state.additiveDetail);

  const handleSelectedRows = (rowItem: GridRow) => {
    console.log(rowItem);
    const plantPart: any = rowItem.data?.plantPart?.value;
    setActiveRowId(rowItem.id.toString());
    setExtractionID(0);
    setPlantFunctionalityId(+rowItem.id);
    dispatch(getPlantExtractionsByPlantPart(plantId, +plantPart));
  };
  // const handleRowClick = (rowItem: GridRow) => {
  //   const plantPart: any = rowItem.data?.plantPart?.value;
  //   setActiveRowId(rowItem.id);
  //   setExtractionID(0);
  //   setPlantFunctionalityId(+rowItem.id);
  //   dispatch(getPlantExtractionsByPlantPart(plantId, +plantPart));
  // };
  const handleCancelModal = () => {
    (async () => {
      dispatch(showOverlay());
      await setShowReplacementTagging(false);
      await setSelectedProductCategory([]);
      await setSelectedFoodCategory([]);
      await dispatch(hideOverlay());
    })();
  };
  const handleDoneModal = () => {
    setShowReplacementTagging(false);
    saveAdditivePlantReplacement();
  };
  const handleAddReplacement = () => {
    if (additivePlantReplacementTagging > 0) {
      setShowReplacementTagging(!showReplacementTagging);
    } else {
      saveAdditivePlantReplacement();
    }
  };
  const saveAdditivePlantReplacement = () => {
    console.log(preparationLength);
    if (
      additiveId &&
      plantFunctionalityId &&
      extractionID &&
      preparationLength > 0 &&
      preparationLength < 20
    ) {
      dispatch(
        toastNotifyError(
          'Preparation is less than 20 characters or may be Generic Preparation'
        )
      );
    } else if (
      additiveId &&
      plantFunctionalityId &&
      extractionID &&
      (preparationLength >= 20 || preparationLength == -1)
    ) {
      (async () => {
        dispatch(showOverlay());
        await dispatch(
          addReplacement(
            additiveId,
            plantFunctionalityId,
            extractionID,
            selectedFoodCategory,
            selectedProductCategory,
            comment,
            status,
            replacementType,
            () => {
              dispatch(
                searchPlantsReplacementSuggestion(additiveId, plantId, {})
              );
              setPlantId(0);
              setSelectedValue('');
              setExtractionID(0);
              setPlantFunctionalityId(0);
            }
          )
        );
        dispatch(hideOverlay());
      })();
    }
  };
  return (
    <div className="plantsTabs-container">
      <div className="table-title">
        <h3>
          <Link to={`/plants/${plantId}`} target="_blank">
            {plantName}
          </Link>
        </h3>
        {/* {plantFunctionalityId} -- {extractionID} */}
        <div className="rightbtn-Section">
          <ul className="action-btn">
            <li>
              <Link
                to="#"
                className={
                  plantId > 0 && plantFunctionalityId >= 0 && extractionID == 0
                    ? 'active'
                    : ''
                }
                onClick={() => {
                  setPlantId(0);
                  setPlantFunctionalityId(0);
                  setExtractionID(0);
                  setSelectedValue('');
                }}
              >
                Cancel
              </Link>
            </li>

            {additiveId > 0 && plantFunctionalityId > 0 && extractionID > 0 && (
              <li>
                <Link to="#" className="active" onClick={handleAddReplacement}>
                  Add Replacement
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="row">
        <div className="plantsParts-container">
          <div className="add-functionalities">
            <div className="small-title">
              <h2>Functionalities</h2>
            </div>
            <DataGrid
              dataGridSettings={{
                ...PLANT_FUNCTIONALITY_GRID_SETTINGS,
                limit: plantFunctionalities.totalResultCount,
                showResult: false,
                dataGridClass: 'plant-functionality-replacement',
              }}
              gridData={{
                ...plantFunctionalities,
                rowList: (plantFunctionalities.rowList || []).map((row) => ({
                  ...row,
                  ...(+row.id === +activeRowId ? { active: true } : {}),
                })),
              }}
              selectionType="radio"
              onRowsSelect={handleSelectedRows}
            />
          </div>
        </div>
      </div>
      {plantExtractions && plantExtractions.totalResultCount > 0 && (
        <PlantProperties
          plantId={plantId}
          plantExtractions={plantExtractions}
          setExtractionID={setExtractionID}
          readOnly={true}
          functionality={functionality}
          functionalityName={functionalityName}
        />
      )}
      {plantExtractions && plantExtractions.totalResultCount == 0 && (
        <div className="dateNotFound">
          <h1>
            No Data Found&nbsp;-&nbsp;
            <Link to={`/plants/${plantId}`} className="active">
              Click Here To Add
            </Link>
          </h1>
        </div>
      )}
      {additiveId > 0 && plantFunctionalityId > 0 && extractionID > 0 && (
        <div className="table-title btnRight">
          <div className="rightbtn-Section">
            <ul className="action-btn">
              <li>
                <Link
                  to="#"
                  onClick={() => {
                    setPlantId(0);
                    setPlantFunctionalityId(0);
                    setExtractionID(0);
                    setSelectedValue('');
                  }}
                >
                  Cancel
                </Link>
              </li>

              <li>
                <Link to="#" className="active" onClick={handleAddReplacement}>
                  Add Replacement
                </Link>
              </li>
            </ul>
          </div>
        </div>
      )}
      {showReplacementTagging && (
        <ReplacementTagging
          showReplacementTagging={showReplacementTagging}
          additiveId={additiveId}
          additiveReplacementId={0}
          productCategoryLookUp={productCategoryLookUp}
          foodCategoryLookUp={foodCategoryLookUp}
          handleDoneModal={handleDoneModal}
          handleCancel={handleCancelModal}
          setSelectedFoodCategory={setSelectedFoodCategory}
          setSelectedProductCategory={setSelectedProductCategory}
          selectedFoodCategory={selectedFoodCategory}
          selectedProductCategory={selectedProductCategory}
          setComment={setComment}
          comment={comment}
          setReplacementType={setReplacementType}
          replacementType={replacementType}
          setStatus={setStatus}
          status={status}
        />
      )}
    </div>
  );
};
export default SearchPlantReplacement;
