import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import Select from 'react-select';

import DataGrid from '../DataGrid';
import ImageLoader from '../ImageLoader';
import {
  GridCell,
  GridRow,
  GridData,
  SERVICE_STATUS,
  LookUp,
} from '../../utils/types';
import {
  getPlantExtractions,
  savePlantExtraction,
  updatePlantExtraction,
} from '../../slices/plantDetail';
import {
  PLANT_EXTRACTION_GRID_SETTINGS,
  PLANT_FORM_EXCLUDE_IDS,
  PLANT_PART_EXCLUDE_IDS,
} from '../../utils/constants';
import ConfirmModal from '../ConfirmModal';
import { PLANT_MSG } from '../../utils/messages';

interface PlantExtractLabValidationProp {
  plantId: number;
  plantExtractions: GridData;
  plantExtractionSamples: GridData;
}
const getEditExtractionFormData = (
  plantFuncRow: Record<string, GridCell> | undefined = {}
) =>
  Object.keys(plantFuncRow).reduce(
    (acc, rowCellKey) => ({
      ...acc,
      [rowCellKey]:
        plantFuncRow[rowCellKey].value || plantFuncRow[rowCellKey].label,
    }),
    {}
  );

const PlantExtractLabValidation = ({ plantId, plantExtractions, plantExtractionSamples }: PlantExtractLabValidationProp) => {
  const dispatch = useAppDispatch();
  const progressStatus = useAppSelector((state) => state.plantDetail.status);
  const extractRef = useRef<HTMLDivElement>(null);

  const { plantPartsLookUp } = useAppSelector((state) => state.plantDetail);
  const [plantFormLookUp, setPlantFormLookUp] = useState([]);
  const [plantSubPartsLookUp, setPlantSubPartsLookUp] = useState([]);
  const [extractionFormData, setExtractionFormData] = useState(
    getEditExtractionFormData()
  );
  const [showAddExtraction, setShowAddExtraction] = useState(false);
  const [plantExtractionId, setPlantExtractionId] = useState(0);
  const [plantFormError, setPlantFormError] = useState(false);
  const [plantPartError, setPlantPartError] = useState(false);
  const [preparationError, setPreparationError] = useState(false);
  const [isExtractButton, setExtractButton] = useState(false);
  const [isShowConfirmModel, setShowConfirmModel] = useState(false);
  const [valueChange, setValueChange] = useState(false);

  const handleConfirmModal = () => {
    handleToggle();
  };
  const handleCancelModal = () => {
    setShowConfirmModel(false);
  };
  const handleToggle = () => {
    setShowAddExtraction(!showAddExtraction);
    setExtractionFormData({});
    setPlantExtractionId(0);
    setPlantFormError(false);
    setPlantPartError(false);
    setPreparationError(false);
    setShowConfirmModel(false);
    setValueChange(false);
    setPlantFormLookUp([]);
  };

  const handleEditClick = (rowItem: GridRow) => {
    setPlantExtractionId(Number(rowItem.id));
    setShowAddExtraction(true);
    setExtractionFormData(getEditExtractionFormData(rowItem.data));
    //Need to optimise the code

    const indexForPlantPart = plantPartsLookUp.find(
      (object) => object.value === rowItem.data.plantPart.value
    );
    const plantPartForms =
      typeof indexForPlantPart != 'undefined' ? indexForPlantPart.forms : [];

    setPlantFormLookUp(plantPartForms);

    const plantSubParts =
      typeof indexForPlantPart != 'undefined' ? indexForPlantPart.subParts : [];

    setPlantSubPartsLookUp(plantSubParts);

    //
    setPlantFormError(false);
    setPlantPartError(false);
    setPreparationError(false);
    setValueChange(false);
    extractRef.current !== null &&
      extractRef.current.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectChange = (
    selectID: string,
    selectedOption: { value: number; label: string; forms: []; subParts: [] }
  ) => {
    if (selectID === 'plantPart') {
      setPlantPartError(false);
      setPlantFormLookUp(selectedOption.forms);
      setPlantSubPartsLookUp(selectedOption.subParts);
      setExtractionFormData({
        ...extractionFormData,
        [selectID]: selectedOption.value,
        ['plantForm']: '',
        ['plantSubPart']: '',
      });
      setValueChange(true);
    } else if (selectID === 'plantSubPart') {
      setExtractionFormData({
        ...extractionFormData,
        [selectID]: selectedOption.value,
      });
      setValueChange(true);
    } else if (selectID === 'plantForm') {
      setExtractionFormData({
        ...extractionFormData,
        [selectID]: selectedOption.value,
      });
      setValueChange(true);
      setPlantFormError(false);
    }
  };
  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    event.currentTarget.value === ''
      ? setPreparationError(true)
      : setPreparationError(false);
    setExtractionFormData({
      ...extractionFormData,
      [event.currentTarget.name]: event.currentTarget.value,
    });
    setValueChange(true);
  };

  // Save-Update Plant Functionality
  const updateExtraction = () => {
    if (!plantFormError && !plantPartError && plantExtractionId) {
      dispatch(
        updatePlantExtraction(extractionFormData, plantExtractionId, () => {
          dispatch(getPlantExtractions(plantId));
          handleToggle();
          setPlantFormError(false);
          setPlantPartError(false);
          setPreparationError(false);
        })
      );
    }
  };
  const saveExtraction = () => {
    dispatch(
      savePlantExtraction(extractionFormData, plantId, () => {
        dispatch(getPlantExtractions(plantId));
        handleToggle();
        setPlantFormError(false);
        setPlantPartError(false);
        setPreparationError(false);
      })
    );
  };

  const validateExtraction = () => {
    const updatedPlantPartStatus = !!(
      !extractionFormData ||
      !extractionFormData.plantPart ||
      PLANT_PART_EXCLUDE_IDS.includes(extractionFormData.plantPart)
    );
    const updatedPlantFormStatus =
      !extractionFormData ||
      !extractionFormData.plantForm ||
      PLANT_FORM_EXCLUDE_IDS.includes(extractionFormData.plantForm);

    const updatedPreparationStatus = !!(
      !extractionFormData || !extractionFormData.preparation
    );
    setPlantFormError(updatedPlantFormStatus);
    setPlantPartError(updatedPlantPartStatus);
    setPreparationError(updatedPreparationStatus);

    if (
      !updatedPlantFormStatus &&
      !updatedPlantPartStatus &&
      !updatedPreparationStatus
    ) {
      setExtractButton(true);
      plantExtractionId ? updateExtraction() : saveExtraction();
    }
  };
  //Cancel Click
  const handleOnCancel = () => {
    valueChange && setShowConfirmModel(true);
    !valueChange && handleToggle();
  };
  return (
    <>
      <div className="row" ref={extractRef}>
        <div className="plantsParts-container">
          <div className="add-functionalities">
            <div className="small-title">
              <h2>Lab Validations</h2>
              {!showAddExtraction && (
                <Link to="#" className="addBtn" onClick={handleToggle}>
                  <span>
                    <ImageLoader
                      className="imgFirst img-fluid"
                      name="plus.svg"
                    />
                    <ImageLoader
                      className="imghover img-fluid"
                      name="plus-green.svg"
                    />
                  </span>
                </Link>
              )}
            </div>
            {showAddExtraction && (
              <div className="formListing-block">
                <div className="formSection-New">
                  <ul className="formListing">
                    <li>
                      <label htmlFor="plantPart">Plant Part *</label>
                      <strong>
                        <Select
                          name="plantPart"
                          options={plantPartsLookUp}
                          onChange={(selectedOption) =>
                            handleSelectChange('plantPart', selectedOption)
                          }
                          value={plantPartsLookUp.filter(
                            (obj) => obj.value === extractionFormData.plantPart
                          )}
                        />
                        {plantPartError && (
                          <p className="error-msz">{PLANT_MSG.SELECT_PART}</p>
                        )}
                      </strong>
                    </li>

                    <li>
                      <label htmlFor="plantSubPart">Plant Sub Part</label>
                      <strong>
                        <Select
                          name="plantSubPart"
                          options={plantSubPartsLookUp}
                          onChange={(selectedOption) =>
                            handleSelectChange('plantSubPart', selectedOption)
                          }
                          value={plantSubPartsLookUp.filter(
                            (obj) =>
                              obj.value === extractionFormData.plantSubPart
                          )}
                        />
                      </strong>
                    </li>

                    <li>
                      <label htmlFor="plantForm">Plant Form *</label>
                      <strong>
                        <Select
                          name="plantForm"
                          options={plantFormLookUp}
                          onChange={(selectedOption) =>
                            handleSelectChange('plantForm', selectedOption)
                          }
                          value={
                            plantFormLookUp &&
                            plantFormLookUp.filter(
                              (obj) =>
                                obj.value === extractionFormData.plantForm
                            )
                          }
                        />
                        {plantFormError && (
                          <p className="error-msz">{PLANT_MSG.SELECT_FORM}</p>
                        )}
                      </strong>
                    </li>

                    <li>
                      <label htmlFor="supplier">Supplier *</label>
                      <strong>
                        <Select
                          name="supplier"
                          options={plantFormLookUp}
                          onChange={(selectedOption) =>
                            handleSelectChange('plantForm', selectedOption)
                          }
                          value={
                            plantFormLookUp &&
                            plantFormLookUp.filter(
                              (obj) =>
                                obj.value === extractionFormData.plantForm
                            )
                          }
                        />
                        {plantFormError && (
                          <p className="error-msz">{PLANT_MSG.SELECT_FORM}</p>
                        )}
                      </strong>
                    </li>
                    <li className="fullCol topAlign">
                      <label htmlFor="description">Description *</label>
                      <strong>
                        <textarea
                          name="description"
                          value={extractionFormData?.preparation || ''}
                          onChange={handleFormChange}
                        ></textarea>
                        {preparationError && (
                          <p className="error-msz">
                            {PLANT_MSG.ENTER_PREPARATION}
                          </p>
                        )}
                      </strong>
                    </li>
                  </ul>
                </div>
                <ul className="action-btn">
                  <li>
                    <button className="btn btnNormal" onClick={handleOnCancel}>
                      Cancel
                    </button>
                  </li>
                  <li>
                    <button
                      className="active btn btnNormal"
                      onClick={validateExtraction}
                      disabled={
                        progressStatus === SERVICE_STATUS.INPROGRESS &&
                        isExtractButton
                      }
                    >
                      {plantExtractionId
                        ? 'Save Sample'
                        : 'Add Sample'}
                    </button>
                  </li>
                </ul>
              </div>
            )}

            <DataGrid
              dataGridSettings={{
                ...PLANT_EXTRACTION_GRID_SETTINGS,
                limit: plantExtractions.totalResultCount,
                showResult: false,
              }}
              gridData={{
                ...plantExtractions,
                totalResultCount: plantExtractions.totalResultCount,
              }}
              onRowEdit={handleEditClick}
            />
          </div>
        </div>
      </div>
      {isShowConfirmModel && (
        <ConfirmModal
          isShowModal={true}
          handleCancel={handleCancelModal}
          handleConfirm={handleConfirmModal}
          message={PLANT_MSG.LEAVE_UNSAVED}
        />
      )}
    </>
  );
};
export default PlantExtractLabValidation;
