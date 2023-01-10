import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import ImageLoader from '../ImageLoader';
import { GridRow } from '../../utils/types';
import { ADDITIVE_REPLACEMENT_GROUPS_SETTING, ADDITIVE_SYNONYMS_GRID_SETTING } from '../../utils/constants';
import DataGrid from '../DataGrid';
import AddReplacementGroup from './AddReplacementGroup';

interface ReplacementGroupsProp {
  additiveId: number;
}
const ReplacementGroups = ({ additiveId }: ReplacementGroupsProp) => {
  const dispatch = useAppDispatch();

  const [isShowModal, setIsShowModal] = useState(false);
  const [showAddReplacementGroup, setShowAddReplacementGroup] = useState(false);
  const { replacementGroupGridData, synonymsGridData } = useAppSelector(
    (state) => state.additiveDetail
  );
  const handleToggle = () => {
    setShowAddReplacementGroup(!showAddReplacementGroup);
    setIsShowModal(!isShowModal);
  };

  // const handleEditClick = (rowItem: GridRow) => {
  //   setSynonymFormData(getEditSynonymFormData(rowItem.data));
  //   setShowAddSynonyms(true);
  //   setAdditiveSynonymId(+rowItem.id);
  //   setSelectedLanguages(rowItem.data.language);
  // };
  const handleCancelModal = () => {
    setIsShowModal(!isShowModal);
    setShowAddReplacementGroup(!showAddReplacementGroup);
  };
  console.log(additiveId);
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
              ...ADDITIVE_REPLACEMENT_GROUPS_SETTING,
              limit: replacementGroupGridData.totalResultCount,
              showResult: false,
            }}
            gridData={{
              ...replacementGroupGridData,
              totalResultCount: synonymsGridData.totalResultCount,
            }}
          />
        </div>
      </div>
      {isShowModal && (
        <AddReplacementGroup
          isShowModal={isShowModal}
          title={'Create Replacement Group'}
          additiveId={additiveId}
          productAdditivePicklist={[]}
          handleCancel={handleCancelModal}
        />
      )}
    </div>
  );
};
export default ReplacementGroups;
