import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import Select from 'react-select';
import ImageLoader from '../ImageLoader';
import { GridCell, GridRow } from '../../utils/types';
import { ADDITIVE_SYNONYMS_GRID_SETTING } from '../../utils/constants';
import DataGrid from '../DataGrid';
import { getSynonyms } from '../../slices/additiveDetail';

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
        plantFuncRow[rowCellKey].label || plantFuncRow[rowCellKey].value,
    }),
    {}
  );

const AdditiveSynonyms = ({ additiveId }: AdditiveSynonymsProp) => {
  //const dispatch = useAppDispatch();

  const { synonymsGridData, languagesLookUp } = useAppSelector(
    (state) => state.additiveDetail
  );
  const [synonymFormData, setSynonymFormData] = useState(
    getEditSynonymFormData()
  );

  const [showAddSynonyms, setShowAddSynonyms] = useState(false);
  const [additiveSynonymId, setAdditiveSynonymId] = useState(0);
  const [selectedLanguages, setSelectedLanguages] = useState([]);
  const [synonymsError, setSynonymsError] = useState(false);
  const [lP
    angaugeError, setLangaugeError] = useState(false);

  const handleToggle = () => {
    setShowAddSynonyms(!showAddSynonyms);
    setSynonymFormData({});
    setSelectedLanguages([]);
    setAdditiveSynonymId(0);
  };

  const handleEditClick = (rowItem: GridRow) => {
    setSynonymFormData(getEditSynonymFormData(rowItem.data));
    setShowAddSynonyms(true);
    setAdditiveSynonymId(+rowItem.id);
    setSelectedLanguages(rowItem.data?.languageSet);
  };

  const handleSelectChange = (
    selectID: string,
    selectedOption: { value: string; label: string; forms: [] }
  ) => {
    setSynonymFormData({
      ...synonymFormData,
      [selectID]: selectedOption.value,
    });
  };

  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setSynonymFormData({
      ...synonymFormData,
      [event.currentTarget.name]: event.currentTarget.value,
    });
  };

  // Save-Update Synonyms Functionality
  const updateSynonyms = () => {
    if (!synonymsError && langaugeError && additiveSynonymId) {
      dispatch(
        updateSynonyms(synonymFormData, additiveSynonymId, () => {
          dispatch(getSynonyms(additiveId));
          handleToggle();
          setSynonymsError(false);
          setLangaugeError(false);
        })
      );
    }
  };
  const saveSynonyms = () => {
    dispatch(
      saveSynonyms(setSynonymFormData, additiveId, () => {
        dispatch(getSynonyms(additiveId));
        handleToggle();
        setSynonymsError(false);
        setLangaugeError(false);
      })
    );
  };

  const validateSynonyms = () => {
    // const updatedPlantFormStatus =
    //   !extractionFormData || !extractionFormData.plantForm;
    // const updatedPlantPartStatus = !!(
    //   !extractionFormData || !extractionFormData.plantPart
    // );
    // const updatedPreparationStatus = !!(
    //   !extractionFormData || !extractionFormData.preparation
    // );
    // setPlantFormError(updatedPlantFormStatus);
    // setPlantPartError(updatedPlantPartStatus);
    // setPreparationError(updatedPreparationStatus);
    // if (
    //   !updatedPlantFormStatus &&
    //   !updatedPlantPartStatus &&
    //   !updatedPreparationStatus
    // ) {
    //   plantExtractionId ? updateExtraction() : saveExtraction();
    // }
  };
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
                        name="synonyms"
                        value={synonymFormData.synonyms}
                        // onChange={(e) => handleChange(e, ID)}
                      />
                    </strong>
                  </li>

                  <li>
                    <label htmlFor="plantForm">Language *</label>
                    <strong>
                      <Select
                        name="language"
                        isMulti
                        options={languagesLookUp}
                        onChange={(selectedOption) =>
                          handleSelectChange('language', selectedOption)
                        }
                        value={selectedLanguages}
                      />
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
                  <Link to="#" className="active" onClick={validateSynonyms}>
                    {additiveSynonymId ? 'Save Synonyms' : 'Add Synonyms'}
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
