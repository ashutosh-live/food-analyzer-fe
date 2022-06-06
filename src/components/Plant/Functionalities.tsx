import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import Select from 'react-select';

import DataGrid from '../DataGrid';
import ImageLoader from '../ImageLoader';

import type { GridRow, GridCell } from '../../utils/types';
import { PLANT_DETAIL_GRID_SETTINGS } from '../../utils/constants';
import {
  getPlantFunctionalities,
  getLookUp,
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
        plantFuncRow[rowCellKey].id || plantFuncRow[rowCellKey].label,
    }),
    {}
  );

const Functionalities = ({ plantId }: FunctionlitiesProp) => {
  const dispatch = useAppDispatch();

  const { plantFunctionalities, plantFunctionalitiesLookup } = useAppSelector(
    (state) => state.plantDetail
  );
  const [showAddFunctionality, setShowAddFunctionality] = useState(false);
  const [functionalityFormData, setFunctionalityFormData] = useState(
    getEditFuncFormData()
  );
  const [plantFunctionlityId, setPlantFunctionlityId] = useState(0);

  const plantPartOptions = [
    { value: 1, label: 'Fruit' },
    { value: 2, label: 'Leaf' },
    { value: 3, label: 'Stem' },
    { value: 1, label: 'Root' },
    { value: 1, label: 'Seeds' },
  ];
  const sourceOptions = [
    { value: 1, label: 'food_db' },
    { value: 2, label: 'practical_plants' },
    { value: 3, label: 'pfaf_plants' },
  ];

  useEffect(() => {
    const plantIdNum = +(plantId || 0);
    dispatch(getPlantFunctionalities(plantIdNum));
    dispatch(getLookUp());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);

  const handleToggle = () => {
    setShowAddFunctionality(!showAddFunctionality);
    setFunctionalityFormData('');
  };

  const handleEditClick = (rowItem: GridRow) => {
    setPlantFunctionlityId(Number(rowItem.id));
    setShowAddFunctionality(true);
    setFunctionalityFormData(getEditFuncFormData(rowItem.data));
  };

  const handleSelectChange = (
    selectID: string,
    selectedOption: { value: string; label: string }
  ) => {
    setFunctionalityFormData({
      ...functionalityFormData,
      [selectID]: selectedOption.value,
    });
  };
  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFunctionalityFormData({
      ...functionalityFormData,
      [event.currentTarget.name]: event.currentTarget.value,
    });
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
                    <span>
                      <Select
                        name="functionality"
                        options={plantFunctionalitiesLookup}
                        onChange={(selectedOption) =>
                          handleSelectChange('functionality', selectedOption)
                        }
                        value={plantFunctionalitiesLookup.filter(
                          (obj) =>
                            obj.value === functionalityFormData.functionality
                        )}
                      />
                    </span>
                  </li>
                  <li>
                    <label htmlFor="source">Source</label>
                    <span>
                      <Select
                        name="source"
                        options={sourceOptions}
                        onChange={(selectedOption) =>
                          handleSelectChange('source', selectedOption)
                        }
                        value={sourceOptions.filter(
                          (obj) => obj.value === functionalityFormData.source
                        )}
                      />
                    </span>
                  </li>
                  <li>
                    <label className="lineHeight" htmlFor="bioActiveCompounds">
                      Bio Active
                      <br />
                      Compounds
                    </label>
                    <span>
                      <input
                        type="text"
                        name="bioActiveCompounds"
                        defaultValue={
                          functionalityFormData?.bioActiveCompounds || ''
                        }
                        onChange={handleFormChange}
                      />
                    </span>
                  </li>
                  <li className="topAlign">
                    <label htmlFor="explanation">Explanation</label>
                    <span>
                      <textarea
                        name="explanation"
                        value={functionalityFormData?.explanation || ''}
                        onChange={handleFormChange}
                      ></textarea>
                    </span>
                  </li>
                </ul>
                <ul className="formListing">
                  <li>
                    <label htmlFor="plantPart">Plant Part</label>
                    <span>
                      <Select
                        name="plantPart"
                        options={plantPartOptions}
                        onChange={(selectedOption) =>
                          handleSelectChange('plantPart', selectedOption)
                        }
                        value={plantPartOptions.filter(
                          (obj) => obj.value === functionalityFormData.plantPart
                        )}
                      />
                    </span>
                  </li>
                  <li>
                    <label htmlFor="sourceLink">Source link</label>
                    <span>
                      <input
                        type="text"
                        name="sourceLink"
                        defaultValue={functionalityFormData?.sourceLink || ''}
                        onChange={handleFormChange}
                      />
                    </span>
                  </li>
                  <li className="topAlign">
                    <label htmlFor="comment">Comment</label>
                    <span>
                      <textarea
                        name="comment"
                        defaultValue={functionalityFormData?.comment || ''}
                        onChange={handleFormChange}
                      ></textarea>
                    </span>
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
                    onClick={
                      plantFunctionlityId
                        ? updateFunctionality
                        : savePlantFunctionality
                    }
                  >
                    Add Functionaliy
                  </Link>
                </li>
              </ul>
            </div>
          )}

          <DataGrid
            dataGridSettings={{
              ...PLANT_DETAIL_GRID_SETTINGS,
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
export default Functionalities;
