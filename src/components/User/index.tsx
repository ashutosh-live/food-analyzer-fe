import { useAppSelector } from '../../hooks';
import { USER_GRID_SETTINGS } from '../../utils/constants';
import DataGrid from '../DataGrid';

const UsersList = () => {
  const usersGridFilterOptions = useAppSelector(
    (state) => state.plant.plantsFilterOptions
  );
  const usersGridData = useAppSelector((state) => state.plant.plantsGridData);
  return (
    <DataGrid
      dataGridSettings={USER_GRID_SETTINGS}
      gridData={{
        ...usersGridData,
        totalResultCount: usersGridData.totalResultCount,
        page: usersGridData.page - 1,
      }}
      filterOptionsMap={usersGridFilterOptions}
      onAttrChange={() => {}}
      selectedRowList={() => {}}
      onRowsSelect={() => {}}
      onRowClick={() => {}}
      onExport={() => {}}
      customColumns={{}}
    />
  );
};

export default UsersList;
