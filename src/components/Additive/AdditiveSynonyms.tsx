import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import Select from 'react-select';
import ImageLoader from '../ImageLoader';
import { GridCell, GridRow } from '../../utils/types';
import { ADDITIVE_SYNONYMS_GRID_SETTING } from '../../utils/constants';
import DataGrid from '../DataGrid';
import {
  getSynonyms,
  updateSynonyms,
  saveSynonyms,
} from '../../slices/additiveDetail';
import { ADDITIVE_MSG } from '../../utils/messages';
import { validateSynonym } from '../../utils/validation';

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
        plantFuncRow[rowCellKey].label ||
        plantFuncRow[rowCellKey].value ||
        plantFuncRow[rowCellKey],
    }),
    {}
  );

const AdditiveSynonyms = ({ additiveId }: AdditiveSynonymsProp) => {
  const dispatch = useAppDispatch();

  const { synonymsGridData, languagesLookUp } = useAppSelector(
    (state) => state.additiveDetail
  );
  const [synonymFormData, setSynonymFormData] = useState(
    getEditSynonymFormData()
  );

  const [showAddSynonyms, setShowAddSynonyms] = useState(false);
  const [additiveSynonymId, setAdditiveSynonymId] = useState(0);
  const [selectedLanguages, setSelectedLanguages] = useState([]);
  const [synonymsError, setSynonymsError] = useState('');
  const [langaugeError, setLangaugeError] = useState(false);
  useEffect(() => {
    dispatch(getSynonyms(additiveId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveId]);
  const handleToggle = () => {
    setShowAddSynonyms(!showAddSynonyms);
    setSynonymFormData({
      ['language']: languagesLookUp[0].value,
    });
    setSelectedLanguages([]);
    setAdditiveSynonymId(0);
  };

  const handleEditClick = (rowItem: GridRow) => {
    setSynonymFormData(getEditSynonymFormData(rowItem.data));
    setShowAddSynonyms(true);
    setAdditiveSynonymId(+rowItem.id);
    setSelectedLanguages(rowItem.data.language);
  };

  const handleSelectChange = (
    selectID: string,
    selectedOption: { value: string; label: string; forms: [] }
  ) => {
    setSynonymFormData({
      ...synonymFormData,
      [selectID]: selectedOption.value,
    });
    setSelectedLanguages([selectedOption]);
    setLangaugeError(false);
  };

  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const validSynoyms = validateSynonym(event.currentTarget.value);
    if (!validSynoyms.isValidSynonym) {
      setSynonymsError(validSynoyms.synonymError);
    } else {
      setSynonymsError('');
    }
    setSynonymFormData({
      ...synonymFormData,
      [event.currentTarget.name]: event.currentTarget.value,
    });
  };

  const validateSynonyms = () => {
    const updatedSynonymsStatus = !synonymFormData || !synonymFormData.synonyms;
    const updatedLangaugeStatus = !synonymFormData || !synonymFormData.language;
    const validSynoyms = validateSynonym(synonymFormData.synonyms);
    if (!validSynoyms.isValidSynonym) {
      setSynonymsError(validSynoyms.synonymError);
    } else {
      setSynonymsError('');
    }
    setLangaugeError(updatedLangaugeStatus);
    if (!synonymsError && !updatedSynonymsStatus && !updatedLangaugeStatus) {
      additiveSynonymId ? handleUpdateSynonyms() : handleSaveSynonyms();
    }
  };

  // Save-Update Synonyms Functionality
  const handleUpdateSynonyms = () => {
    if (!synonymsError && !langaugeError && additiveSynonymId) {
      dispatch(
        updateSynonyms(synonymFormData, additiveId, additiveSynonymId, () => {
          dispatch(getSynonyms(additiveId));
          handleToggle();
          setSynonymsError('');
          setLangaugeError(false);
        })
      );
    }
  };
  const handleSaveSynonyms = () => {
    dispatch(
      saveSynonyms(synonymFormData, additiveId, () => {
        dispatch(getSynonyms(additiveId));
        handleToggle();
        setSynonymsError('');
        setLangaugeError(false);
      })
    );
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
                    <label htmlFor="plantPart">Synonym *</label>
                    <strong>
                      <input
                        type="text"
                        name="synonyms"
                        value={synonymFormData?.synonyms || ''}
                        onChange={handleFormChange}
                      />
                      {synonymsError && (
                        <p className="error-msz">{synonymsError}</p>
                      )}
                    </strong>
                  </li>

                  <li>
                    <label htmlFor="plantForm">Language *</label>
                    <strong>
                      <Select
                        name="language"
                        options={languagesLookUp}
                        onChange={(selectedOption) =>
                          handleSelectChange('language', selectedOption)
                        }
                        value={
                          selectedLanguages.length > 0
                            ? selectedLanguages
                            : languagesLookUp[0]
                        }
                      />
                      {langaugeError && (
                        <p className="error-msz">
                          {ADDITIVE_MSG.SELECT_LANGUAGE}
                        </p>
                      )}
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
            onIconEdit={handleEditClick}
          />
        </div>
      </div>
    </div>
  );
};
export default AdditiveSynonyms;
