import { useRef, useState } from 'react';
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
import { PLANT_EXTRACTION_GRID_SETTINGS } from '../../utils/constants';

interface PlantExtractProp {
  plantId: number;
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

const PlantExtract = ({ plantId }: PlantExtractProp) => {
  const dispatch = useAppDispatch();
  const progressStatus = useAppSelector((state) => state.plantDetail.status);
  const extractRef = useRef<HTMLDivElement>(null);

  const { plantExtractions, plantPartsLookUp } = useAppSelector(
    (state) => state.plantDetail
  );
  const [plantFormLookUp, setPlantFormLookUp] = useState([]);
  const [extractionFormData, setExtractionFormData] = useState(
    getEditExtractionFormData()
  );

  const [showAddExtraction, setShowAddExtraction] = useState(false);
  const [plantExtractionId, setPlantExtractionId] = useState(0);
  const [plantFormError, setPlantFormError] = useState(false);
  const [plantPartError, setPlantPartError] = useState(false);
  const [preparationError, setPreparationError] = useState(false);
  const [isExtractButton, setExtractButton] = useState(false);

  const handleToggle = () => {
    setShowAddExtraction(!showAddExtraction);
    setExtractionFormData({});
    setPlantExtractionId(0);
    setPlantFormError(false);
    setPlantPartError(false);
    setPreparationError(false);
  };

  const handleEditClick = (rowItem: GridRow) => {
    setPlantExtractionId(Number(rowItem.id));
    setShowAddExtraction(true);
    setExtractionFormData(getEditExtractionFormData(rowItem.data));
    //Need to optimise the code
    const indexForPlantPart = plantPartsLookUp.find(
      (object) => object.value === rowItem.data.plantPart.value
    );
    setPlantFormLookUp(indexForPlantPart.forms);
    //
    setPlantFormError(false);
    setPlantPartError(false);
    setPreparationError(false);
    extractRef.current !== null &&
      extractRef.current.scrollIntoView({ behavior: 'smooth' });
    
  };

  const handleSelectChange = (
    selectID: string,
    selectedOption: { value: string; label: string; forms: [] }
  ) => {
    setExtractionFormData({
      ...extractionFormData,
      [selectID]: selectedOption.value,
    });
    if (selectID === 'plantPart') {
      setPlantFormLookUp(selectedOption.forms);
      setPlantFormError(true);
    }
    selectID === 'plantForm' && setPlantFormError(false);
    selectID === 'plantPart' && setPlantPartError(false);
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
    const updatedPlantFormStatus =
      !extractionFormData || !extractionFormData.plantForm;
    const updatedPlantPartStatus = !!(
      !extractionFormData || !extractionFormData.plantPart
    );
    const updatedPreparationStatus = !!(
      !extractionFormData || !extractionFormData.preparation
    );
    setPlantFormError(updatedPlantFormStatus);
    setPlantPartError(updatedPlantPartStatus);
    setPreparationError(updatedPreparationStatus);

<<<<<<< HEAD
    if (!updatedPlantFormStatus && !updatedPlantPartStatus) {
      setExtractButton(true);
=======
    if (
      !updatedPlantFormStatus &&
      !updatedPlantPartStatus &&
      !updatedPreparationStatus
    ) {
>>>>>>> 5c6d4267b46e42cb1a8bc78c6a27dfa1f13572d2
      plantExtractionId ? updateExtraction() : saveExtraction();
    }
  };
  return (
    <div className="row" ref={extractRef}>
      <div className="plantsParts-container">
        <div className="add-functionalities">
          <div className="small-title">
            <h2>Preparations</h2>
            {!showAddExtraction && (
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
                        <p className="error-msz">Please select plant part</p>
                      )}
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
                            (obj) => obj.value === extractionFormData.plantForm
                          )
                        }
                      />
                      {plantFormError && (
                        <p className="error-msz"> Please select form</p>
                      )}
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
                        <p className="error-msz">Please enter preparation</p>
                      )}
                    </strong>
                  </li>
                </ul>
              </div>
              <ul className="action-btn">
                <li>
                  <button className="btn btnNormal" onClick={handleToggle}>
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
                    {plantExtractionId ? 'Save Preparation' : 'Add Preparation'}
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
  );
};
export default PlantExtract;
