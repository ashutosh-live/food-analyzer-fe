import { useCallback, useState } from 'react';
import AsyncSelect from 'react-select/async';
import { debounce } from 'underscore';

import { getPlantReplacementSuggestions } from '../../services/additiveDetail';
import PlantReplacementWrapper from './PlantReplacementWrapper';
import { LookUp } from '../../utils/types';
import ImageLoader from '../ImageLoader';
import DataGrid from '../DataGrid';
import { ADDITIVE_REPLACEMENT_GRID_SETTINGS } from '../../utils/constants';
import { useAppSelector } from '../../hooks';
interface PlantReplacementProps {
  additiveId: number;
  functionality: number;
}

const PlantReplacement = ({
  additiveId,
  functionality,
}: PlantReplacementProps) => {
  const [plantId, setPlantId] = useState(0);
  const [plantName, setPlantName] = useState('');
  const { replacementGridData } = useAppSelector(
    (state) => state.additiveDetail
  );

  const handleInputChange = (newValue: string) => {
    newValue.replace(/\W/g, '');
  };

  const handleOnChange = (selectedOption: LookUp) => {
    setPlantId(+selectedOption.value);
    setPlantName(selectedOption.label);
  };

  const loadOptions = useCallback(
    debounce((inputValue: string, callback: any) => {
      getAsyncOptions(inputValue).then((options) => callback(options));
    }, 500),
    []
  );

  const getAsyncOptions = (inputValue: string) =>
    getPlantReplacementSuggestions(inputValue, functionality).then(
      (response) => response.data
    );

  return (
    <div className="row">
      <div className="additivesContanier plantsParts-container">
        <div className="plantReplacement-Block">
          <div className="filterSection">
            <h2>Search Plant Replacement</h2>
            <div className="main-search">
              <AsyncSelect
                cacheOptions
                loadOptions={loadOptions}
                onChange={(selectedOption) => handleOnChange(selectedOption)}
                // defaultOptions
                onInputChange={handleInputChange}
              />
              <button>
                <ImageLoader
                  className="imgFirst img-fluid"
                  name="search-icon.svg"
                  alt=""
                  title=""
                />
              </button>
            </div>
          </div>
        </div>
        {plantId > 0 && (
          <PlantReplacementWrapper
            plantId={plantId}
            plantName={plantName}
            functionality={functionality}
          />
        )}
        <h2>Prior Replacements</h2>
        <DataGrid
          dataGridSettings={{
            ...ADDITIVE_REPLACEMENT_GRID_SETTINGS,
            limit: replacementGridData.length,
            showResult: false,
          }}
          gridData={{
            ...replacementGridData,
            totalResultCount: replacementGridData.length,
          }}
        />
      </div>
    </div>
  );
};

export default PlantReplacement;
