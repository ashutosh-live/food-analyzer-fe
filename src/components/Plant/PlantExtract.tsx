import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import Select from 'react-select';

import DataGrid from '../DataGrid';
import ImageLoader from '../ImageLoader';
import { GridCell, GridRow } from '../../utils/types';
import {
  getPlantExtractions,
  getPlantFormsLookUp,
  savePlantExtraction,
  updatePlantExtraction,
} from '../../slices/plantDetail';
import { PLANT_EXTRACTION_GRID_SETTINGS } from '../../utils/constants';

interface PlantExtractProp {
  plantId: number | string;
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
  const { plantExtractions, plantPartsLookUp, plantFormsLookUp } =
    useAppSelector((state) => state.plantDetail);
  const [showAddExtraction, setShowAddExtraction] = useState(false);
  const [extractionFormData, setExtractionFormData] = useState(
    getEditExtractionFormData()
  );
  const [plantExtractionId, setPlantExtractionId] = useState(0);
  const [plantFormError, setPlantFormError] = useState(false);
  const [plantPartError, setPlantPartError] = useState(false);

  useEffect(() => {
    const plantIdNum = +(plantId || 0);
    dispatch(getPlantExtractions(plantIdNum));
    dispatch(getPlantFormsLookUp());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);

  const handleToggle = () => {
    setShowAddExtraction(!showAddExtraction);
    setExtractionFormData({});
    setPlantExtractionId(0);
    setPlantFormError(false);
    setPlantPartError(false);
  };

  const handleEditClick = (rowItem: GridRow) => {
    setPlantExtractionId(Number(rowItem.id));
    setShowAddExtraction(true);
    setExtractionFormData(getEditExtractionFormData(rowItem.data));
    setPlantFormError(false);
    setPlantPartError(false);
  };

  const handleSelectChange = (
    selectID: string,
    selectedOption: { value: string; label: string }
  ) => {
    setExtractionFormData({
      ...extractionFormData,
      [selectID]: selectedOption.value,
    });
    selectID === 'plantForm' && setPlantFormError(false);
    selectID === 'plantPart' && setPlantPartError(false);
  };
  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setExtractionFormData({
      ...extractionFormData,
      [event.currentTarget.name]: event.currentTarget.value,
    });
  };

  // Save-Update Plant Functionality
  const updateExtraction = () => {
    if (!plantFormError && !plantPartError && plantExtractionId) {
      const plantIdNum = +(plantId || 0);
      dispatch(
        updatePlantExtraction(extractionFormData, plantExtractionId, () => {
          dispatch(getPlantExtractions(plantIdNum));
          handleToggle();
          setPlantFormError(false);
          setPlantPartError(false);
        })
      );
    }
  };
  const saveExtraction = () => {
    const plantIdNum = +(plantId || 0);
    dispatch(
      savePlantExtraction(extractionFormData, plantIdNum, () => {
        dispatch(getPlantExtractions(plantIdNum));
        handleToggle();
        setPlantFormError(false);
        setPlantPartError(false);
      })
    );
  };

  const validateExtraction = () => {
    const updatedPlantFormStatus =
      !extractionFormData || !extractionFormData.plantForm;
    const updatedPlantPartStatus = !!(
      !extractionFormData || !extractionFormData.plantPart
    );
    setPlantFormError(updatedPlantFormStatus);
    setPlantPartError(updatedPlantPartStatus);

    if (!updatedPlantFormStatus && !updatedPlantPartStatus) {
      plantExtractionId ? updateExtraction() : saveExtraction();
    }
  };
  return (
    <div className="row">
      <div className="plantsParts-container">
        <div className="add-functionalities">
          <div className="small-title">
            <h2>Plant Preparations</h2>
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
                    <label htmlFor="plantPart">Plant Part</label>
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
                    <label htmlFor="plantForm">Plant Form</label>
                    <strong>
                      <Select
                        name="plantForm"
                        options={plantFormsLookUp}
                        onChange={(selectedOption) =>
                          handleSelectChange('plantForm', selectedOption)
                        }
                        value={plantFormsLookUp.filter(
                          (obj) => obj.value === extractionFormData.plantForm
                        )}
                      />
                      {plantFormError && (
                        <p className="error-msz"> Please select form</p>
                      )}
                    </strong>
                  </li>
                  <li className="fullCol topAlign">
                    <label htmlFor="preparation">Preparation</label>
                    <strong>
                      <textarea
                        name="preparation"
                        value={extractionFormData?.preparation || ''}
                        onChange={handleFormChange}
                      ></textarea>
                    </strong>
                  </li>
                </ul>
              </div>
              <ul className="action-btn">
                <li>
                  <Link to="#" onClick={handleToggle}>
                    Cancel
                  </Link>
                </li>
                <li>
                  <Link to="#" className="active" onClick={validateExtraction}>
                    {plantExtractionId ? 'Save Preparation' : 'Add Preparation'}
                  </Link>
                </li>
              </ul>
            </div>
          )}

          <DataGrid
            dataGridSettings={{
              ...PLANT_EXTRACTION_GRID_SETTINGS,
              limit: 1,
              showResult: false,
            }}
            gridData={{
              ...plantExtractions,
              totalResultCount: 1,
            }}
            onRowEdit={handleEditClick}
          />
        </div>
      </div>
    </div>
  );
};
export default PlantExtract;
