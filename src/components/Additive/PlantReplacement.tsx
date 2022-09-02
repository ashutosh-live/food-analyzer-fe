import { useCallback, useState } from 'react';
import AsyncSelect from 'react-select/async';
import { debounce } from 'underscore';
import { useAppSelector } from '../../hooks';

import { getPlantReplacementSuggestions } from '../../services/additiveDetail';
import SearchPlantReplacement from './SearchPlantReplacement';
import { LookUp } from '../../utils/types';
import ImageLoader from '../ImageLoader';
import DataGrid from '../DataGrid';
import { ADDITIVE_REPLACEMENT_GRID_SETTINGS } from '../../utils/constants';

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
  const [selectedValue, setSelectedValue] = useState('');
  console.log(selectedValue);

  const [extractionID, setExtractionID] = useState(0);
  const [plantFunctionalityId, setPlantFunctionalityId] = useState(0);
  const { replacementGridData } = useAppSelector(
    (state) => state.additiveDetail
  );
  const handleInputChange = (newValue: string) => {
    newValue.replace(/\W/g, '');
  };

  const handleOnChange = (selectedOption: LookUp) => {
    setPlantId(+selectedOption.value);
    setPlantName(selectedOption.label);
    setSelectedValue(selectedOption);
    console.log(selectedOption);
    setExtractionID(0);
    setPlantFunctionalityId(0);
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
      (response) => {
        const obj = [
          {
            value: '38',
            label: 'Chinese cabbage',
            commonName: true,
            scientificName: false,
          },
          {
            value: '132375',
            label: 'Chicory',
            commonName: false,
            scientificName: true,
          },
        ];
        console.log(response.data);
        return obj;
        // return response.data;
      }
    );
  const formatOptionLabel = ({
    value,
    label,
    commonName,
    scientificName,
  }: {
    value: string;
    label: string;
    commonName: boolean;
    scientificName: boolean;
  }) => (
    <div className="css-searchText">
      <div className="label-option">{label}</div>
      {commonName && (
        <div className="css-scientificName-option">Common Name</div>
      )}
      {scientificName && (
        <div className="css-scientificName-option">Scientific name</div>
      )}
    </div>
  );

  const handleRowClick = (rowItem: {
    id: number | string;
    data: { plantName: { value: number; label: string } };
  }) => {
    window.open(`/plants/${rowItem.data.plantName.value}`, '_blank');
  };
  return (
    <div className="row">
      <div className="additivesContanier plantsParts-container">
        <div className="plantReplacement-Block">
          <div className="filterSection">
            <h2>Search Plant</h2>
            <div className="main-search">
              <AsyncSelect
                cacheOptions
                formatOptionLabel={formatOptionLabel}
                loadOptions={loadOptions}
                onChange={(selectedOption) => handleOnChange(selectedOption)}
                // defaultOptions
                onInputChange={handleInputChange}
                placeholder="Search By Common Name ..."
                value={selectedValue}
              />
              {selectedValue && (
                <button
                  className="closeBtn"
                  onClick={() => {
                    setPlantId(0);
                    setPlantFunctionalityId(0);
                    setExtractionID(0);
                    setSelectedValue('');
                  }}
                >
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
          </div>
        </div>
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
          />
        )}
        <div className="subHeading">
          <h2>Prior Replacements</h2>
        </div>
        <DataGrid
          dataGridSettings={{
            ...ADDITIVE_REPLACEMENT_GRID_SETTINGS,
            limit: replacementGridData.totalResultCount,
            showResult: false,
          }}
          gridData={{
            ...replacementGridData,
            totalResultCount: replacementGridData.totalResultCount,
          }}
          onRowClick={handleRowClick}
        />
      </div>
    </div>
  );
};

export default PlantReplacement;
