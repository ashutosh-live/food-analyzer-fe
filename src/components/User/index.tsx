import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { getUsersFilters, getUsersGridData } from '../../slices/user';
import { USER_GRID_SETTINGS } from '../../utils/constants';
import { GRID_FILTER_TYPE, SORT_ORDER, TaskFormData } from '../../utils/types';
import DataGrid, { computeFilters } from '../DataGrid';
import UserDateCell from '../DataGrid/UserDataCell';

const getGridFilterSelection = ({
  page = 1,
  sortKey = null,
  sortOrder = SORT_ORDER.NONE,
  searchString = '',
  selectedFilters = {},
  searchColumnList = computeFilters(USER_GRID_SETTINGS.filterList)
    .searchColumnList,
}) => {
  const filters = {
    page,
    ...(USER_GRID_SETTINGS.limit ? { limit: USER_GRID_SETTINGS.limit } : {}),
    ...(sortKey ? { sortKey, sortOrder } : {}),
    ...(searchString !== ''
      ? {
          searchColumnList: searchColumnList.map(({ id }) => id),
          searchString,
        }
      : {}),
    ...Object.keys(selectedFilters).reduce((acc, filterKey) => {
      const { type: filterType, value: filterVal } = selectedFilters[filterKey];
      if (filterType === GRID_FILTER_TYPE.SELECT) {
        return filterVal ? { ...acc, [filterKey]: filterVal.value } : acc;
      }
      return filterVal.start && filterVal.end
        ? {
            ...acc,
            [filterKey]: `${filterVal.start}-${filterVal.end}`,
          }
        : acc;
    }, {}),
  };
  return filters;
};

const UsersList = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const usersGridFilterOptions = useAppSelector(
    (state) => state.user.usersFilterOptions
  );
  const usersGridData = useAppSelector((state) => state.user.usersGridData);
  const [selectedRowList, setSelectedRowList] = useState([]);
  const dataGridSelections =
    useAppSelector((state) => state.dataGrid[USER_GRID_SETTINGS.dataGridID]) ||
    {};

  useEffect(() => {
    console.log('test');
    // Update the document title using the browser API
    dispatch(getUsersGridData(getGridFilterSelection(dataGridSelections)));
    dispatch(getUsersFilters());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRowClick = (rowItem: { id: any }) => {
    navigate(`/users/${rowItem.id}`);
  };
  const handleGridAttrChange = (val) => {
    dispatch(getUsersGridData(getGridFilterSelection(val)));
  };

  const createTask = (formData: TaskFormData) => {
    setSelectedRowList([]);
    console.log(formData);
  };
  console.log(usersGridData);
  return (
    <DataGrid
      dataGridSettings={USER_GRID_SETTINGS}
      gridData={{
        ...usersGridData,
        totalResultCount: usersGridData.totalResultCount,
        page: usersGridData.page - 1,
      }}
      filterOptionsMap={usersGridFilterOptions}
      onAttrChange={handleGridAttrChange}
      selectedRowList={selectedRowList}
      onRowsSelect={(rowList) => {
        setSelectedRowList(rowList);
      }}
      onRowClick={handleRowClick}
      customColumns={{
        assignedTo: UserDateCell,
        lastUpdatedBy: UserDateCell,
      }}
    />
  );
};

export default UsersList;
