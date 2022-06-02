import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';

import DataGrid from '../DataGrid';
import ImageLoader from '../ImageLoader';

import type { PlantFunctionlity } from '../../utils/types';
import { PLANT_DETAIL_GRID_SETTINGS } from '../../utils/constants';
import { getPlantFunctionalities } from '../../slices/plantDetail';

interface FunctionlitiesProp {
  plantId: number | string;
}
const getPlantFunctionlity = (plantFunctionality: PlantFunctionlity) => {
  return {
    functionality: plantFunctionality.functionality,
    explanation: plantFunctionality.explanation,
    bioActiveComponent: plantFunctionality.bioActiveCompounds,
    plantPart: plantFunctionality.plantPart,
    source: plantFunctionality.source,
    sourceLink: plantFunctionality.sourceLink,
    comment: plantFunctionality.comment,
  };
};

const Functionalities = ({ plantId }: FunctionlitiesProp) => {
  const dispatch = useAppDispatch();
  const [showAddFunctionality, setShowAddFunctionality] = useState(false);
  const { plantFunctionalities } = useAppSelector((state) => state.plantDetail);
  const [plantFunctionality, setPlantFunctionlity] = useState(
    getPlantFunctionlity({
      functionality: 0,
      explanation: '',
      bioActiveComponent: '',
      plantPart: 0,
      source: 0,
      sourceLink: '',
      comment: '',
    })
  );

  useEffect(() => {
    const plantIdNum = +(plantId || 0);
    dispatch(getPlantFunctionalities(plantIdNum));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);

  const handleToggle = () => {
    setShowAddFunctionality(!showAddFunctionality);
  };

  const handleEditClick = (rowItem: { data: PlantFunctionlity }) => {
    setShowAddFunctionality(true);
    setPlantFunctionlity(rowItem.data);
  };
  //console.log(plantFunctionalities);
  return (
    <>
      <div className="small-title">
        <h2>Plant Functionalities</h2>
        <Link
          to="javascript:void(0);"
          className="addBtn"
          onClick={handleToggle}
        >
          <span>
            <ImageLoader className="imgFirst img-fluid" name="plus.svg" />
            <ImageLoader className="imghover img-fluid" name="plus-green.svg" />
          </span>
        </Link>
      </div>
      {showAddFunctionality && (
        <div className="formListing-block">
          <div className="formSection-New">
            <ul className="formListing">
              <li>
                <label htmlFor="functionality">Functionality</label>
                <span>
                  <select name="functionality">
                    <option>Select</option>
                  </select>
                </span>
              </li>
              <li className="topAlign">
                <label htmlFor="explanation">Explanation</label>
                <span>
                  <textarea
                    name="explanation"
                    defaultValue={plantFunctionality.explanation.label}
                  ></textarea>
                </span>
              </li>
              <li>
                <label className="lineHeight" htmlFor="bio-active">
                  Bio Active
                  <br />
                  Component
                </label>
                <span>
                  <input
                    type="text"
                    name="bio-active"
                    defaultValue={plantFunctionality.bioActiveCompounds.label}
                  />
                </span>
              </li>
            </ul>
            <ul className="formListing">
              <li>
                <label htmlFor="source">Source</label>
                <span>
                  <select name="source">
                    <option>Select</option>
                  </select>
                </span>
              </li>
              <li>
                <label htmlFor="source-link">Source link</label>
                <span>
                  <input
                    type="text"
                    name="source-link"
                    defaultValue={plantFunctionality.sourceLink.label}
                  />
                </span>
              </li>
              <li className="topAlign">
                <label htmlFor="comment">Comment</label>
                <span>
                  <textarea
                    name="comment"
                    defaultValue={plantFunctionality.comment.label || ''}
                  ></textarea>
                </span>
              </li>
            </ul>
          </div>
          <ul className="action-btn">
            <li>
              <Link to="javascript:void(0);">Cancel</Link>
            </li>
            <li>
              <Link to="javascript:void(0);" className="active">
                Add Functionaliy
              </Link>
            </li>
          </ul>
        </div>
      )}

      <div className="table-wrapper">
        <DataGrid
          dataGridSettings={{
            ...PLANT_DETAIL_GRID_SETTINGS,
            limit: plantFunctionalities.length,
            showResults: false,
          }}
          gridData={{
            ...plantFunctionalities,
            totalResultCount: plantFunctionalities.length,
          }}
          onRowEdit={handleEditClick}
        />
      </div>
    </>
  );
};
export default Functionalities;
