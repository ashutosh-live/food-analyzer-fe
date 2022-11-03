import DataGrid from '../DataGrid';
import { ADDITIVE_REPLACEMENT_GRID_SETTINGS } from '../../utils/constants';
import { useAppSelector } from '../../hooks';

// interface PriorReplacementsProps {
//   additiveId: number;
//   functionality: number;
// }

const PriorReplacements = () => {
  const { replacementGridData, replacementSuggestions } = useAppSelector(
    (state) => state.additiveDetail
  );
  const handleRowClick = (rowItem: {
    id: number | string;
    data: { plantName: { value: number; label: string } };
  }) => {
    window.open(`/plants/${rowItem.data.plantName.value}`, '_blank');
  };
  console.log(replacementSuggestions);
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
        onRowClick={handleRowClick}
      />
    </>
  );
};

export default PriorReplacements;
