import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import Select from 'react-select';

import DataGrid from '../DataGrid';
import ImageLoader from '../ImageLoader';
import { GridCell, GridRow } from '../../utils/types';
import {
  getPlantExtractions,
  savePlantExtraction,
  updatePlantExtraction,
} from '../../slices/plantDetail';
import { ADDITIVE_SYNONYMS_GRID_SETTING } from '../../utils/constants';

interface AdditiveSynonymsProp {
  additiveId: number;
}
const getEditSynonymFormData = (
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

const AdditiveSynonyms = ({ additiveId }: AdditiveSynonymsProp) => {
  const dispatch = useAppDispatch();

  const { synonymsGridData } = useAppSelector((state) => state.additiveDetail);
  //   const [plantFormLookUp, setPlantFormLookUp] = useState([]);
  const [synonymFormData, setSynonymFormData] = useState(
    getEditSynonymFormData()
  );

  const [showAddSynonyms, setShowAddSynonyms] = useState(false);
  //   const [plantExtractionId, setPlantExtractionId] = useState(0);
  //   const [plantFormError, setPlantFormError] = useState(false);
  //   const [plantPartError, setPlantPartError] = useState(false);
  //   const [preparationError, setPreparationError] = useState(false);

  const handleToggle = () => {
    setShowAddSynonyms(!showAddSynonyms);
    // setExtractionFormData({});
    // setPlantExtractionId(0);
    // setPlantFormError(false);
    // setPlantPartError(false);
    // setPreparationError(false);
  };

  const handleEditClick = (rowItem: GridRow) => {
    setSynonymFormData(getEditSynonymFormData(rowItem.data));
  };

  //   const handleSelectChange = (
  //     selectID: string,
  //     selectedOption: { value: string; label: string; forms: [] }
  //   ) => {
  //     setExtractionFormData({
  //       ...extractionFormData,
  //       [selectID]: selectedOption.value,
  //     });
  //     if (selectID === 'plantPart') {
  //       setPlantFormLookUp(selectedOption.forms);
  //       setPlantFormError(true);
  //     }
  //     selectID === 'plantForm' && setPlantFormError(false);
  //     selectID === 'plantPart' && setPlantPartError(false);
  //   };
  //   const handleFormChange = (
  //     event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  //   ) => {
  //     event.currentTarget.value === ''
  //       ? setPreparationError(true)
  //       : setPreparationError(false);
  //     setExtractionFormData({
  //       ...extractionFormData,
  //       [event.currentTarget.name]: event.currentTarget.value,
  //     });
  //   };

  //   // Save-Update Plant Functionality
  //   const updateExtraction = () => {
  //     if (!plantFormError && !plantPartError && plantExtractionId) {
  //       dispatch(
  //         updatePlantExtraction(extractionFormData, plantExtractionId, () => {
  //           dispatch(getPlantExtractions(plantId));
  //           handleToggle();
  //           setPlantFormError(false);
  //           setPlantPartError(false);
  //           setPreparationError(false);
  //         })
  //       );
  //     }
  //   };
  //   const saveExtraction = () => {
  //     dispatch(
  //       savePlantExtraction(extractionFormData, plantId, () => {
  //         dispatch(getPlantExtractions(plantId));
  //         handleToggle();
  //         setPlantFormError(false);
  //         setPlantPartError(false);
  //         setPreparationError(false);
  //       })
  //     );
  //   };

  //   const validateExtraction = () => {
  //     const updatedPlantFormStatus =
  //       !extractionFormData || !extractionFormData.plantForm;
  //     const updatedPlantPartStatus = !!(
  //       !extractionFormData || !extractionFormData.plantPart
  //     );
  //     const updatedPreparationStatus = !!(
  //       !extractionFormData || !extractionFormData.preparation
  //     );
  //     setPlantFormError(updatedPlantFormStatus);
  //     setPlantPartError(updatedPlantPartStatus);
  //     setPreparationError(updatedPreparationStatus);

  //     if (
  //       !updatedPlantFormStatus &&
  //       !updatedPlantPartStatus &&
  //       !updatedPreparationStatus
  //     ) {
  //       plantExtractionId ? updateExtraction() : saveExtraction();
  //     }
  //   };
  return (
    <div className="row">
      <div className="plantsParts-container">
        <div className="add-functionalities">
          <div className="small-title">
            <h2>Synonyms</h2>
            {!showAddSynonyms && (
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
          {showAddSynonyms && (
            <div className="formListing-block">
              <div className="formSection-New">
                <ul className="formListing">
                  <li>
                    <label htmlFor="plantPart">Synonym*</label>
                    <strong>
                      <input
                        type="text"
                        name="synonym"
                        value={synonymFormData.synonym}
                        // onChange={(e) => handleChange(e, ID)}
                      />
                    </strong>
                  </li>

                  <li>
                    <label htmlFor="plantForm">Language *</label>
                    <strong>
                      <Select
                        name="language"
                        //options={}
                        // onChange={(selectedOption) =>
                        //   handleSelectChange('language', selectedOption)
                        // }
                        // value={
                        //   plantFormLookUp &&
                        //   plantFormLookUp.filter(
                        //     (obj) => obj.value === extractionFormData.plantForm
                        //   )
                        // }
                      />
                    </strong>
                  </li>
                  {/* <li className="fullCol topAlign">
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
                  </li> */}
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
              ...ADDITIVE_SYNONYMS_GRID_SETTING,
              limit: synonymsGridData.totalResultCount,
              showResult: false,
            }}
            gridData={{
              ...synonymsGridData,
              totalResultCount: synonymsGridData.totalResultCount,
            }}
            onRowEdit={handleEditClick}
          />
        </div>
      </div>
    </div>
  );
};
export default AdditiveSynonyms;
