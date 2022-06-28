import { useEffect, useState } from 'react';
import PlantProperties from '../Plant/PlantProperties';
import { Link } from 'react-router-dom';

import { useAppDispatch, useAppSelector } from '../../hooks';
import { GridRow } from '../../utils/types';
import DataGrid from '../DataGrid';
import { PLANT_FUNCTIONALITY_GRID_SETTINGS } from '../../utils/constants';
import {
  addReplacement,
  getReplacementGridData,
  getPlantExtractionsByPlantPart,
  getPlantFunctionalitiesByFunctionality,
} from '../../slices/additiveDetail';

interface SearchPlantReplacementProps {
  additiveId: number;
  plantId: number;
  plantName: string;
  functionality: number;
  setPlantId: (plantId: number) => void;
  setSelectedValue: (inputText: string) => void;
}
const SearchPlantReplacement = ({
  additiveId,
  plantId,
  plantName,
  functionality,
  setPlantId,
  setSelectedValue,
}: SearchPlantReplacementProps) => {
  const dispatch = useAppDispatch();
  const [showProperties, setShowProperties] = useState(false);

  const [extractionID, setExtractionID] = useState(0);
  const [plantFunctionalityId, setPlantFunctionalityId] = useState(0);
  const [activeRowId, setActiveRowId] = useState('');

  useEffect(() => {
    dispatch(getPlantFunctionalitiesByFunctionality(plantId, functionality));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);

  const { plantFunctionalities, plantExtractions } = useAppSelector(
    (state) => state.additiveDetail
  );

  const handleRowClick = (rowItem: GridRow) => {
    const plantPart: any = rowItem.data?.plantPart?.value;
    setActiveRowId(rowItem.id);
    setPlantFunctionalityId(rowItem.id);
    dispatch(getPlantExtractionsByPlantPart(plantId, +plantPart));
    setShowProperties(true);
  };

  const handleAddReplacement = () => {
    if (additiveId && plantFunctionalityId && extractionID) {
      dispatch(
        addReplacement(additiveId, plantFunctionalityId, extractionID, () => {
          dispatch(getReplacementGridData(additiveId));
          setPlantId(0);
          setSelectedValue('');
        })
      );
    }
  };
  return (
    <div className="plantsTabs-container">
      <div className="table-title">
        <h3>
          <Link to={`/plants/${plantId}`} target="_blank">
            {plantName}
          </Link>
        </h3>

        <div className="rightbtn-Section">
          <ul className="action-btn">
            <li>
              <Link
                to="#"
                onClick={() => {
                  setPlantId(0);
                  setSelectedValue('');
                }}
              >
                Cancel
              </Link>
            </li>

            {additiveId > 0 && plantFunctionalityId > 0 && extractionID > 0 && (
              <li>
                <Link to="#" className="active" onClick={handleAddReplacement}>
                  Add Replacement
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="row">
        <div className="plantsParts-container">
          <div className="add-functionalities">
            <div className="small-title">
              <h2>Functionalities</h2>
            </div>
            <DataGrid
              dataGridSettings={{
                ...PLANT_FUNCTIONALITY_GRID_SETTINGS,
                limit: plantFunctionalities.totalResultCount,
                showResult: false,
              }}
              gridData={{
                ...plantFunctionalities,
                rowList: (plantFunctionalities.rowList || []).map((row) => ({
                  ...row,
                  ...(row.id === activeRowId ? { active: true } : {}),
                })),
              }}
              onRowClick={handleRowClick}
            />
          </div>
        </div>
      </div>
      {showProperties && (
        <>
          <PlantProperties
            plantId={plantId}
            plantExtractions={plantExtractions}
            setExtractionID={setExtractionID}
          />
          <div className="dateNotFound">
            <h1>
              No Data Found <Link to="#">Click Here To Add</Link>
            </h1>
          </div>
        </>
      )}
      {additiveId > 0 && plantFunctionalityId > 0 && extractionID > 0 && (
        <div className="table-title btnRight">
          <div className="rightbtn-Section">
            <ul className="action-btn">
              <li>
                <Link
                  to="#"
                  onClick={() => {
                    setPlantId(0);
                    setSelectedValue('');
                  }}
                >
                  Cancel
                </Link>
              </li>

              <li>
                <Link to="#" className="active" onClick={handleAddReplacement}>
                  Add Replacement
                </Link>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
export default SearchPlantReplacement;
