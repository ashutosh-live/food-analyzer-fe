import { useCallback, useState } from 'react';
import AsyncSelect from 'react-select/async';
import { debounce } from 'underscore';

import { getPlantReplacementSuggestions } from '../../services/additiveDetail';
import PlantReplacementWrapper from './PlantReplacementWrapper';
import { LookUp } from '../../utils/types';
import ImageLoader from '../ImageLoader';
interface PlantReplacementProps {
  additiveId: number;
  functionality: number;
}

const PlantReplacement = ({
  additiveId,
  functionality,
}: PlantReplacementProps) => {
  console.log(additiveId);
  const [plantId, setPlantId] = useState(0);
  const [plantName, setPlantName] = useState('');
  const handleInputChange = (newValue: string) => {
    newValue.replace(/\W/g, '');
  };

  const handleOnChange = (selectedOption: LookUp) => {
    setPlantId(+selectedOption.value);
    setPlantName(selectedOption.label);
  };

  const loadOptions = useCallback(
    debounce((inputValue, callback) => {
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
            <h2>Plant Replacements</h2>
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

        {/* <DataGrid
          dataGridSettings={{
            ...PLANT_REPLACEMENT_GRID_SETTINGS,
            limit: plantsReplacementGridData.length,
            showResult: false,
          }}
          gridData={{
            ...plantsReplacementGridData,
            totalResultCount: plantsReplacementGridData.length,
          }}
        /> */}
      </div>
    </div>
  );
};

export default PlantReplacement;
