import { useCallback, useEffect, useState } from 'react';
import AsyncSelect from 'react-select/async';
import { debounce, filter } from 'underscore';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { getPlantReplacementSuggestions } from '../../services/additiveDetail';
import SearchPlantReplacement from './SearchPlantReplacement';
import {
  AdditiveFunctionalityField,
  AdditiveSuggestionFilters,
  LookUp,
} from '../../utils/types';
import ImageLoader from '../ImageLoader';
import DataGrid from '../DataGrid';
import { ADDITIVE_REPLACEMENT_SUGGESTIONS_GRID_SETTINGS } from '../../utils/additive';
import { searchPlantsReplacementSuggestion } from '../../slices/additiveDetail';
import { ADDITIVE_SUGGESION_FILTERS } from '../../utils/additiveFunctionalityMapping';
import { hideOverlay, showOverlay } from '../../slices/Overlay';
import { validateProperty } from '../../utils/validation';
import { toastNotifyError } from '../../slices/toast';

interface PlantReplacementProps {
  additiveId: number;
  functionality: number;
  additivePlantReplacementTagging: number;
  functionalityName: string;
}

const PlantReplacement = ({
  additiveId,
  functionality,
  additivePlantReplacementTagging,
  functionalityName,
}: PlantReplacementProps) => {
  const dispatch = useAppDispatch();
  const [plantId, setPlantId] = useState(0);
  const [plantName, setPlantName] = useState('');
  const [selectedValue, setSelectedValue] = useState('');
  const [extractionID, setExtractionID] = useState(0);
  const [plantFunctionalityId, setPlantFunctionalityId] = useState(0);
  const { replacementSuggestions } = useAppSelector(
    (state) => state.additiveDetail
  );
  const [changeFilters, setChangeFilters] = useState(false);
  const [additiveSuggestionFilters, setAdditiveSuggestionFilters] =
    useState<AdditiveSuggestionFilters>([]);
  const [preparationLength, setPreparationLength] = useState(-1);
  useEffect(() => {
    let updateFilters = additiveSuggestionFilters;
    ADDITIVE_SUGGESION_FILTERS[functionalityName] &&
      ADDITIVE_SUGGESION_FILTERS[functionalityName].map(
        (filter: AdditiveFunctionalityField) => {
          updateFilters = {
            ...updateFilters,
            [filter.ID]: {
              min: filter.Min,
              max: filter.Max,
            },
          };
        }
      );
    setAdditiveSuggestionFilters(updateFilters);
    handleSearchReplacementSuggestions(additiveId, 0, updateFilters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveId]);

  const handleInputChange = (newValue: string) => {
    newValue.replace(/\W/g, '');
  };

  const handleOnChange = (selectedOption: LookUp) => {
    setPlantId(+selectedOption.value);
    setPlantName(selectedOption.label);
    setSelectedValue(selectedOption);
    setExtractionID(0);
    setPlantFunctionalityId(0);
    handleSearchReplacementSuggestions(
      additiveId,
      +selectedOption.value,
      additiveSuggestionFilters
    );
  };

  const loadOptions = useCallback(
    debounce((inputValue: string, callback: any) => {
      getAsyncOptions(inputValue, functionality).then((options) =>
        callback(options)
      );
    }, 500),
    [functionality]
  );

  const getAsyncOptions = (inputValue: string, functionalityId: number) =>
    getPlantReplacementSuggestions(inputValue, functionalityId).then(
      (response) => response.data
    );

  const handleSuggestionClick = (rowItem: {
    id: number | string;
    data: {
      plantName: { value: number; label: string };
      preparation: { label: string };
    };
  }) => {
    console.log(rowItem.data.preparation.label.length);
    rowItem.data.preparation.label
      ? setPreparationLength(rowItem.data.preparation.label.length)
      : setPreparationLength(0);
    setPlantId(+rowItem.data.plantName.value);
    setPlantName(rowItem.data.plantName.label);
    setExtractionID(0);
    setPlantFunctionalityId(0);
  };

  const handleFilterChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    field: string
  ) => {
    const e = event.currentTarget;
    //validation to check the numeric field
    const fieldValidate = validateProperty(e.value, 'decimalNegativePositive');
    //
    if (fieldValidate) {
      const fieldObj = additiveSuggestionFilters && {
        ...additiveSuggestionFilters[field],
        [e.name]: e.value,
      };
      const updateFilters = {
        ...additiveSuggestionFilters,
        [field]: fieldObj,
      };
      setAdditiveSuggestionFilters(updateFilters);
      setChangeFilters(true);
    }
  };

  const searchPlantsReplacementSuggestions = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    field: string
  ) => {
    const e = event.currentTarget;
    const fieldValidate = validateProperty(e.value, 'decimalNegativePositive');
    const minValue =
      additiveSuggestionFilters[field]['min'] != ''
        ? +additiveSuggestionFilters[field]['min']
        : '';
    if (fieldValidate) {
      const maxValue = +additiveSuggestionFilters[field]['max'];
      if (
        (minValue != '' && minValue <= maxValue) ||
        minValue == '' ||
        additiveSuggestionFilters[field]['max'] == ''
      ) {
        handleSearchReplacementSuggestions(
          additiveId,
          0,
          additiveSuggestionFilters
        );
      } else {
        const fieldObj = additiveSuggestionFilters && {
          ...additiveSuggestionFilters[field],
          [e.name]: '',
        };
        const updateFilters = {
          ...additiveSuggestionFilters,
          [field]: fieldObj,
        };
        setAdditiveSuggestionFilters(updateFilters);
        dispatch(toastNotifyError('Min should be lesser than Max'));
      }
    } else {
      const fieldObj = additiveSuggestionFilters && {
        ...additiveSuggestionFilters[field],
        [e.name]: '',
      };
      const updateFilters = {
        ...additiveSuggestionFilters,
        [field]: fieldObj,
      };
      setAdditiveSuggestionFilters(updateFilters);
      dispatch(toastNotifyError('Please enter the numeric or decimal digit'));
    }
  };

  const handleSearchClose = () => {
    setPlantId(0);
    setPlantFunctionalityId(0);
    setExtractionID(0);
    setSelectedValue('');
    (async () => {
      dispatch(showOverlay());
      dispatch(
        searchPlantsReplacementSuggestion(
          additiveId,
          0,
          additiveSuggestionFilters,
          () => dispatch(hideOverlay())
        )
      );
      //dispatch(hideOverlay());
    })();
  };
  const handleDefaultFilters = () => {
    let updateFilters = additiveSuggestionFilters;
    ADDITIVE_SUGGESION_FILTERS[functionalityName] &&
      ADDITIVE_SUGGESION_FILTERS[functionalityName].map(
        (filter: AdditiveFunctionalityField) => {
          updateFilters = {
            ...updateFilters,
            [filter.ID]: {
              min: filter.Min,
              max: filter.Max,
            },
          };
        }
      );
    setAdditiveSuggestionFilters(updateFilters);
    setChangeFilters(false);
  };

  const handleSearchReplacementSuggestions = (
    additiveId: number,
    plantId: number,
    additiveSuggestionFilters: AdditiveSuggestionFilters
  ) => {
    (async () => {
      dispatch(showOverlay());
      dispatch(
        searchPlantsReplacementSuggestion(
          additiveId,
          plantId,
          additiveSuggestionFilters,
          () => dispatch(hideOverlay())
        )
      );
      //dispatch(hideOverlay());
    })();
  };
  return (
    <div className="row">
      <div className="additivesContanier plantsParts-container">
        <div className="plantReplacement-Block addtiveColumn-Bar">
          <div className="filterSection">
            <h2>Replacements Suggestions</h2>
          </div>
          <div className="filterBar-coloum">
            <div className="main-search-1">
              <AsyncSelect
                cacheOptions
                //formatOptionLabel={formatOptionLabel}
                loadOptions={loadOptions}
                onChange={(selectedOption) => handleOnChange(selectedOption)}
                // defaultOptions
                onInputChange={handleInputChange}
                placeholder="Search Plant By Common Name, Scientific Name ..."
                value={selectedValue}
              />
              {selectedValue && (
                <button className="closeBtn" onClick={handleSearchClose}>
                  <ImageLoader
                    className="img-fluid"
                    name="close-icon.png"
                    alt=""
                    title=""
                  />
                </button>
              )}
              <button>
                <ImageLoader
                  className="imgFirst img-fluid"
                  name="search-icon.svg"
                  alt=""
                  title=""
                />
              </button>
            </div>
            {ADDITIVE_SUGGESION_FILTERS[functionalityName] && changeFilters && (
              <>
                <div className="filterBtn">
                  <button id="filterToggle" onClick={handleDefaultFilters}>
                    <span>
                      <ImageLoader className="imgFirst" name="Filter.svg" />
                      <ImageLoader
                        className="imghover"
                        name="Filter-green.svg"
                      />
                    </span>
                    <label htmlFor="fileters">Set To Default Filters</label>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
        {ADDITIVE_SUGGESION_FILTERS[functionalityName] && (
          <div className="additive-filter-listing MB0">
            <ul className="range-filter">
              {ADDITIVE_SUGGESION_FILTERS[functionalityName] &&
                ADDITIVE_SUGGESION_FILTERS[functionalityName].map(
                  (filter: AdditiveFunctionalityField, KEY: any) => {
                    if (filter.filter) {
                      return (
                        <li key={KEY}>
                          <h3>
                            {filter.Label} ({filter.Unit})
                          </h3>
                          <div className="range-Value">
                            <span className="halfSec">
                              <label htmlFor="min">Min</label>
                              <input
                                className="minInput"
                                type="text"
                                name="min"
                                value={
                                  additiveSuggestionFilters[filter.ID]
                                    ? additiveSuggestionFilters[filter.ID][
                                        'min'
                                      ]
                                    : ''
                                }
                                onChange={(e) =>
                                  handleFilterChange(e, filter.ID)
                                }
                                onBlur={(e) =>
                                  searchPlantsReplacementSuggestions(
                                    e,
                                    filter.ID
                                  )
                                }
                              />
                            </span>
                            <span className="halfSec">
                              <label htmlFor="max">Max</label>
                              <input
                                className="minInput"
                                type="text"
                                name="max"
                                value={
                                  additiveSuggestionFilters[filter.ID]
                                    ? additiveSuggestionFilters[filter.ID][
                                        'max'
                                      ]
                                    : ''
                                }
                                onChange={(e) =>
                                  handleFilterChange(e, filter.ID)
                                }
                                onBlur={(e) =>
                                  searchPlantsReplacementSuggestions(
                                    e,
                                    filter.ID
                                  )
                                }
                              />
                            </span>
                          </div>
                        </li>
                      );
                    }
                  }
                )}
            </ul>
          </div>
        )}
        {/* <div className="subHeading">
          <h2>Replacements Suggestions</h2>
        </div> */}
        <DataGrid
          dataGridSettings={{
            ...ADDITIVE_REPLACEMENT_SUGGESTIONS_GRID_SETTINGS,
            limit: 3,
            showResult: false,
          }}
          gridData={{
            ...replacementSuggestions,
            totalResultCount: 3,
          }}
          onRowClick={handleSuggestionClick}
        />
        {plantId > 0 && (
          <SearchPlantReplacement
            additiveId={additiveId}
            plantId={plantId}
            plantName={plantName}
            functionality={functionality}
            setPlantId={setPlantId}
            setSelectedValue={setSelectedValue}
            extractionID={extractionID}
            setExtractionID={setExtractionID}
            plantFunctionalityId={plantFunctionalityId}
            setPlantFunctionalityId={setPlantFunctionalityId}
            additivePlantReplacementTagging={additivePlantReplacementTagging}
            functionalityName={functionalityName}
            preparationLength={preparationLength}
          />
        )}
      </div>
    </div>
  );
};

export default PlantReplacement;
