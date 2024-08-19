import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import Select from 'react-select';

import DataGrid from '../DataGrid';
import ImageLoader from '../ImageLoader';
import { GridCell, GridRow, SERVICE_STATUS } from '../../utils/types';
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
import PlantProperties from './PlantProperties';

interface PlantExtractProp {
  plantId: number;
  data?: object;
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

const PlantExtract = ({ plantId, data }: PlantExtractProp) => {
  const dispatch = useAppDispatch();
  const progressStatus = useAppSelector((state) => state.plantDetail.status);
  const extractRef = useRef<HTMLDivElement>(null);

  const {
    plantPartsLookUp,
    plantFormsLookUp,
    plantSubPartsLookUp,
    labSamplesLookUp,
  } = useAppSelector((state) => state.plantDetail);
  const [extractionFormData, setExtractionFormData] = useState(
    getEditExtractionFormData()
  );
  const [showAddExtraction, setShowAddExtraction] = useState(false);
  const [plantExtractionId, setPlantExtractionId] = useState(0);
  const [plantFormError, setPlantFormError] = useState(false);
  const [plantPartError, setPlantPartError] = useState(false);
  const [preparationError, setPreparationError] = useState(false);
  const [preparationCountError, setPreparationCountError] = useState(false);
  const [isExtractButton, setExtractButton] = useState(false);
  const [isShowConfirmModel, setShowConfirmModel] = useState(false);
  const [valueChange, setValueChange] = useState(false);
  const [selectedLabSamples, setSelectedLabSamples] = useState([]);
  const { plantExtractions } = useAppSelector((state) => state.plantDetail);
  useEffect(() => {
    plantId && dispatch(getPlantExtractions(plantId));
    setShowAddExtraction(false);
    setSelectedLabSamples(extractionFormData.labSamples);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);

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
    setSelectedLabSamples([]);
  };

  const handleEditClick = (rowItem: GridRow) => {
    setPlantExtractionId(Number(rowItem.id));
    setShowAddExtraction(true);
    setSelectedLabSamples([]);
    setExtractionFormData(getEditExtractionFormData(rowItem.data));
    setSelectedLabSamples(rowItem.data.labSample ? rowItem.data.labSample : []);
    //Need to optimise the code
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
      setExtractionFormData({
        ...extractionFormData,
        [selectID]: selectedOption.value,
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
    } else if (selectID === 'labSamples') {
      setSelectedLabSamples(selectedOption);
      setExtractionFormData({
        ...extractionFormData,
        [selectID]: selectedOption,
      });
      setValueChange(true);
    }
  };
  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    event.currentTarget.name == 'preparation' &&
    event.currentTarget.value === ''
      ? setPreparationError(true)
      : setPreparationError(false);

    event.currentTarget.value.trim().length < 20
      ? setPreparationCountError(true)
      : setPreparationCountError(false);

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
    let countPreparationStatus = false;
    if (
      extractionFormData &&
      extractionFormData.preparation &&
      extractionFormData.preparation.length <= 20
    ) {
      countPreparationStatus = true;
    }
    setPlantFormError(updatedPlantFormStatus);
    setPlantPartError(updatedPlantPartStatus);
    setPreparationError(updatedPreparationStatus);
    setPreparationCountError(countPreparationStatus);
    if (
      !updatedPlantFormStatus &&
      !updatedPlantPartStatus &&
      !updatedPreparationStatus &&
      !countPreparationStatus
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
              {!data && <h2>Preparations</h2>}
              {!showAddExtraction && !data && (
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
            {!data && showAddExtraction && (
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
                          options={plantFormsLookUp}
                          onChange={(selectedOption) =>
                            handleSelectChange('plantForm', selectedOption)
                          }
                          value={
                            plantFormsLookUp &&
                            plantFormsLookUp.filter(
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
                      <label htmlFor="labSamples">Lab Samples</label>
                      <strong>
                        {
                          <Select
                            name="labSamples"
                            className="abc"
                            options={labSamplesLookUp}
                            onChange={(selectedOption) =>
                              handleSelectChange('labSamples', selectedOption)
                            }
                            isMulti={true}
                            value={selectedLabSamples}
                          />
                        }
                      </strong>
                    </li>
                    <li className="fullCol topAlign">
                      <label htmlFor="sourceLink">Source Link</label>
                      <strong>
                        <input
                          type="text"
                          name="sourceLink"
                          value={extractionFormData?.sourceLink || ''}
                          onChange={handleFormChange}
                        ></input>
                      </strong>
                    </li>
                    <li className="fullCol topAlign">
                      <label htmlFor="preparation">Preparation *</label>
                      <strong>
                        <textarea
                          name="preparation"
                          value={extractionFormData?.preparation || ''}
                          onChange={handleFormChange}
                        ></textarea>
                        {preparationError && (
                          <p className="error-msz">
                            {PLANT_MSG.ENTER_PREPARATION}
                          </p>
                        )}
                        {preparationCountError && (
                          <p className="error-msz">
                            {PLANT_MSG.PREPARATION_COUNT}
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
                        ? 'Save Preparation'
                        : 'Add Preparation'}
                    </button>
                  </li>
                </ul>
              </div>
            )}
            {!data && (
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
                //onRowEdit={handleEditClick}
                onRowClick={handleEditClick}
              />
            )}
            {data && (
              <div className="formListing-block">
                <div className="formSection-New">
                  <ul className="formListing">
                    <li>
                      <label htmlFor="plantPart">Plant Part *</label>
                      <strong>
                        <Select
                          name="plantPart"
                          options={data.plantPart}
                          value={data.plantPart}
                          isDisabled
                        />
                      </strong>
                    </li>

                    <li>
                      <label htmlFor="plantSubPart">Plant Sub Part</label>
                      <strong>
                        <Select
                          name="plantSubPart"
                          options={data.plantSubPart}
                          value={data.plantSubPart}
                          isDisabled
                        />
                      </strong>
                    </li>

                    <li>
                      <label htmlFor="plantForm">Plant Form *</label>
                      <strong>
                        <Select
                          name="plantForm"
                          options={data.plantForm}
                          isDisabled
                          value={data.plantForm}
                        />
                      </strong>
                    </li>
                    <li className="fullCol topAlign">
                      <label htmlFor="sourceLink">Source Link</label>
                      <strong>
                        <input
                          type="text"
                          name="sourceLink"
                          value={data?.preparation.sourceLink || ''}
                        ></input>
                      </strong>
                    </li>
                    <li className="fullCol topAlign">
                      <label htmlFor="preparation">Preparation *</label>
                      <strong>
                        <textarea
                          name="preparation"
                          value={data?.preparation.label || ''}
                          readOnly
                        ></textarea>
                      </strong>
                    </li>
                  </ul>
                </div>
              </div>
            )}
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
      <PlantProperties
        plantId={plantId}
        plantExtractions={plantExtractions}
        readOnly={false}
      />
    </>
  );
};
export default PlantExtract;
