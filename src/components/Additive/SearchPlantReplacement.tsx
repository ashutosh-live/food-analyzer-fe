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
import { ADD_REPLACEMENT_GROUP } from '../DialogComponents';
import { openDialog } from '../../slices/dialog';

interface SearchPlantReplacementProps {
  additiveId: number;
  plantId: number;
  plantName: string;
  functionality: number;
  plantFunctionalityId: number;
  extractionID: number;
  setPlantId: (plantId: number) => void;
  setSelectedValue: (inputText: string) => void;
  setExtractionID: (extractionID: number) => void;
  setPlantFunctionalityId: (plantFunctionalityId: number) => void;
}
const SearchPlantReplacement = ({
  additiveId,
  plantId,
  plantName,
  functionality,
  plantFunctionalityId,
  extractionID,
  setPlantId,
  setSelectedValue,
  setExtractionID,
  setPlantFunctionalityId,
}: SearchPlantReplacementProps) => {
  const dispatch = useAppDispatch();
  const [activeRowId, setActiveRowId] = useState('');

  useEffect(() => {
    dispatch(getPlantFunctionalitiesByFunctionality(plantId, functionality));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);

  const { plantFunctionalities, plantExtractions } = useAppSelector(
    (state) => state.additiveDetail
  );

  const handleSelectedRows = (rowItem: GridRow) => {
    const plantPart: any = rowItem.data?.plantPart?.value;
    setActiveRowId(rowItem.id);
    setExtractionID(0);
    setPlantFunctionalityId(+rowItem.id);
    dispatch(getPlantExtractionsByPlantPart(plantId, +plantPart));
  };
  // const handleRowClick = (rowItem: GridRow) => {
  //   const plantPart: any = rowItem.data?.plantPart?.value;
  //   setActiveRowId(rowItem.id);
  //   setExtractionID(0);
  //   setPlantFunctionalityId(+rowItem.id);
  //   dispatch(getPlantExtractionsByPlantPart(plantId, +plantPart));
  // };

  const handleAddReplacement = () => {
    if (additiveId && plantFunctionalityId && extractionID) {
      // dispatch(
      //   addReplacement(additiveId, plantFunctionalityId, extractionID, () => {
      //     dispatch(getReplacementGridData(additiveId));
      //     setPlantId(0);
      //     setSelectedValue('');
      //     setExtractionID(0);
      //     setPlantFunctionalityId(0);
      //   })
      // );
      openAddProductFormulationModal(ADD_REPLACEMENT_GROUP, {});
    }
  };
  const openAddProductFormulationModal = (
    configSettings: object,
    editGroup: any
  ) => {
    console.log(configSettings);
    dispatch(
      openDialog({
        config: configSettings,
        options: {
          submit: async () => {
            console.log('test');
          },
          defaultTags: [],
          existingTags: [],
          filteredData: {},
          productId: {},
          currentEditGroup: editGroup,
          productAdditivePicklist: {},
        },
      })
    );
  };
  return (
    <div className="plantsTabs-container">
      <div className="table-title">
        <h3>
          <Link to={`/plants/${plantId}`} target="_blank">
            {plantName}
          </Link>
        </h3>
        {/* {plantFunctionalityId} -- {extractionID} */}
        <div className="rightbtn-Section">
          <ul className="action-btn">
            <li>
              <Link
                to="#"
                className={
                  plantId > 0 && plantFunctionalityId >= 0 && extractionID == 0
                    ? 'active'
                    : ''
                }
                onClick={() => {
                  setPlantId(0);
                  setPlantFunctionalityId(0);
                  setExtractionID(0);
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
                dataGridClass: 'plant-functionality-replacement',
              }}
              gridData={{
                ...plantFunctionalities,
                rowList: (plantFunctionalities.rowList || []).map((row) => ({
                  ...row,
                  ...(row.id === activeRowId ? { active: true } : {}),
                })),
              }}
              selectionType="radio"
              onRowsSelect={handleSelectedRows}
            />
          </div>
        </div>
      </div>
      {plantExtractions && plantExtractions.totalResultCount > 0 && (
        <PlantProperties
          plantId={plantId}
          plantExtractions={plantExtractions}
          setExtractionID={setExtractionID}
          readOnly={true}
        />
      )}
      {plantExtractions && plantExtractions.totalResultCount == 0 && (
        <div className="dateNotFound">
          <h1>
            No Data Found&nbsp;-&nbsp;
            <Link to={`/plants/${plantId}`} className="active">
              Click Here To Add
            </Link>
          </h1>
        </div>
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
                    setPlantFunctionalityId(0);
                    setExtractionID(0);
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
