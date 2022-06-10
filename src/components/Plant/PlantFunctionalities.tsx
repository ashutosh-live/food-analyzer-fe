import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import Select from 'react-select';

import DataGrid from '../DataGrid';
import ImageLoader from '../ImageLoader';

import type { GridRow, GridCell } from '../../utils/types';
import { PLANT_FUNCTIONALITY_GRID_SETTINGS } from '../../utils/constants';
import {
  getPlantFunctionalities,
  getLookUp,
  getPlantPartsLookUp,
  getSourceLookUp,
  savePlantFuncationlity,
  updatePlantFuncationlity,
} from '../../slices/plantDetail';

interface FunctionlitiesProp {
  plantId: number | string;
}

const getEditFuncFormData = (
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

const PlantFunctionalities = ({ plantId }: FunctionlitiesProp) => {
  const dispatch = useAppDispatch();

  const {
    plantFunctionalities,
    plantFunctionalitiesLookup,
    plantPartsLookUp,
    sourceLookup,
  } = useAppSelector((state) => state.plantDetail);
  const [showAddFunctionality, setShowAddFunctionality] = useState(false);
  const [functionalityFormData, setFunctionalityFormData] = useState(
    getEditFuncFormData()
  );
  const [plantFunctionlityId, setPlantFunctionlityId] = useState(0);

  useEffect(() => {
    const plantIdNum = +(plantId || 0);
    dispatch(getPlantFunctionalities(plantIdNum));
    dispatch(getLookUp());
    dispatch(getPlantPartsLookUp());
    dispatch(getSourceLookUp());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);

  const handleToggle = () => {
    setShowAddFunctionality(!showAddFunctionality);
    setFunctionalityFormData({});
    setPlantFunctionlityId(0);
    setFunctionalityError(false);
    setPlantPartError(false);
  };

  const handleEditClick = (rowItem: GridRow) => {
    setPlantFunctionlityId(Number(rowItem.id));
    setShowAddFunctionality(true);
    setFunctionalityFormData(getEditFuncFormData(rowItem.data));
    setFunctionalityError(false);
    setPlantPartError(false);
  };

  const handleSelectChange = (
    selectID: string,
    selectedOption: { value: string; label: string }
  ) => {
    setFunctionalityFormData({
      ...functionalityFormData,
      [selectID]: selectedOption.value,
    });
    selectID === 'functionality' && setFunctionalityError(false);
    selectID === 'plantPart' && setPlantPartError(false);
  };
  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFunctionalityFormData({
      ...functionalityFormData,
      [event.currentTarget.name]: event.currentTarget.value,
    });
  };

  const [functionalityError, setFunctionalityError] = useState(false);
  const [plantPartError, setPlantPartError] = useState(false);
  const validateFunctionality = () => {
    const updatedPlantFunctionalityStatus =
      !functionalityFormData || !functionalityFormData.functionality;

    const updatedPlantPartStatus =
      !functionalityFormData || !functionalityFormData.plantPart;

    setFunctionalityError(updatedPlantFunctionalityStatus);
    setPlantPartError(updatedPlantPartStatus);

    if (!updatedPlantFunctionalityStatus && !updatedPlantPartStatus) {
      plantFunctionlityId ? updateFunctionality() : savePlantFunctionality();
    }
  };

  //Save-Update Plant Functionality
  const updateFunctionality = () => {
    const plantIdNum = +(plantId || 0);
    dispatch(
      updatePlantFuncationlity(
        functionalityFormData,
        plantFunctionlityId,
        () => {
          dispatch(getPlantFunctionalities(plantIdNum));
          handleToggle();
          setFunctionalityError(false);
          setPlantPartError(false);
        }
      )
    );
  };
  const savePlantFunctionality = () => {
    const plantIdNum = +(plantId || 0);
    dispatch(
      savePlantFuncationlity(functionalityFormData, plantIdNum, () => {
        dispatch(getPlantFunctionalities(plantIdNum));
        handleToggle();
        setFunctionalityError(false);
        setPlantPartError(false);
      })
    );
  };
  return (
    <div className="row">
      <div className="plantsParts-container">
        <div className="add-functionalities">
          <div className="small-title">
            <h2>Plant Functionalities</h2>
            {!showAddFunctionality && (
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
          {showAddFunctionality && (
            <div className="formListing-block">
              <div className="formSection-New">
                <ul className="formListing">
                  <li>
                    <label htmlFor="functionality">Functionality</label>
                    <strong>
                      <Select
                        name="functionality"
                        options={plantFunctionalitiesLookup}
                        onChange={(selectedOption) =>
                          handleSelectChange('functionality', selectedOption)
                        }
                        value={plantFunctionalitiesLookup.find(
                          (obj) =>
                            obj.value === functionalityFormData.functionality
                        )}
                      />
                      {functionalityError && (
                        <p className="error-msz">Please select functionality</p>
                      )}
                    </strong>
                  </li>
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
                          (obj) => obj.value === functionalityFormData.plantPart
                        )}
                      />
                      {plantPartError && (
                        <p className="error-msz">Please select plant part</p>
                      )}
                    </strong>
                  </li>
                  <li>
                    <label htmlFor="source">Source</label>
                    <strong>
                      <Select
                        name="source"
                        options={sourceLookup}
                        onChange={(selectedOption) =>
                          handleSelectChange('source', selectedOption)
                        }
                        value={sourceLookup.filter(
                          (obj) => obj.value === functionalityFormData.source
                        )}
                      />
                    </strong>
                  </li>
                  <li>
                    <label htmlFor="sourceLink">Source link</label>
                    <strong>
                      <input
                        type="text"
                        name="sourceLink"
                        defaultValue={functionalityFormData?.sourceLink || ''}
                        onChange={handleFormChange}
                      />
                    </strong>
                  </li>
                  <li className="topAlign">
                    <label className="lineHeight" htmlFor="bioActiveCompounds">
                      Bio Active
                      <br />
                      Compounds
                    </label>
                    <strong>
                      <textarea
                        name="bioActiveCompounds"
                        value={functionalityFormData?.bioActiveCompounds || ''}
                        onChange={handleFormChange}
                      ></textarea>
                    </strong>
                  </li>
                  <li className="topAlign">
                    <label htmlFor="explanation">Explanation</label>
                    <strong>
                      <textarea
                        name="explanation"
                        value={functionalityFormData?.explanation || ''}
                        onChange={handleFormChange}
                      ></textarea>
                    </strong>
                  </li>

                  <li className="topAlign">
                    <label htmlFor="comment">Comment</label>
                    <strong>
                      <textarea
                        name="comment"
                        value={functionalityFormData?.comment || ''}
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
                  <Link
                    to="#"
                    className="active"
                    onClick={validateFunctionality}
                  >
                    {plantFunctionlityId
                      ? 'Save Functionality'
                      : 'Add Functionality'}
                  </Link>
                </li>
              </ul>
            </div>
          )}

          <DataGrid
            dataGridSettings={{
              ...PLANT_FUNCTIONALITY_GRID_SETTINGS,
              limit: plantFunctionalities.length,
              showResult: false,
            }}
            gridData={{
              ...plantFunctionalities,
              totalResultCount: plantFunctionalities.length,
            }}
            onRowEdit={handleEditClick}
          />
        </div>
      </div>
    </div>
  );
};
export default PlantFunctionalities;
