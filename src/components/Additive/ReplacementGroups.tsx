import { useState } from 'react';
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

interface ReplacementGroupsProp {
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

const ReplacementGroups = ({ additiveId }: ReplacementGroupsProp) => {
  const dispatch = useAppDispatch();

  const [isShowModal, setIsShowModal] = useState(false);
  const [showAddReplacementGroup, setShowAddReplacementGroup] = userState(false);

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

  return (
    <div className="row">
      <div className="plantsParts-container">
        <div className="add-functionalities">
          <div className="small-title">
            <h2>Replacement Groups</h2>
            {!showAddReplacementGroup && (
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
            onRowEdit={handleEditClick}
          />
        </div>
      </div>
    </div>
  );
};
export default ReplacementGroups;
