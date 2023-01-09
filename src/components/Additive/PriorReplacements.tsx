import DataGrid from '../DataGrid';
import { ADDITIVE_REPLACEMENT_GRID_SETTINGS } from '../../utils/constants';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { deleteAdditivePlantReplacement } from '../../slices/additiveDetail';

// interface PriorReplacementsProps {
//   additiveId: number;
//   functionality: number;
// }

const PriorReplacements = () => {
  const dispatch = useAppDispatch();
  const { replacementGridData } = useAppSelector(
    (state) => state.additiveDetail
  );
  const handleRowClick = (rowItem: {
    id: number | string;
    data: { plantName: { value: number; label: string } };
  }) => {
    window.open(`/plants/${rowItem.data.plantName.value}`, '_blank');
  };

  const handleRowDelete = (rowItem: { id: number | string }) => {
    console.log(rowItem.id);
    dispatch(deleteAdditivePlantReplacement(rowItem.id));
  };
  return (
    <>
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
        onRowDelete={handleRowDelete}
        onRowClick={handleRowClick}
      />
    </>
  );
};

export default PriorReplacements;
