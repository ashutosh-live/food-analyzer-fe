import { useEffect } from 'react';

import type {
  GridSettings,
  GridData,
  UserDateCellProps,
  GridFilter,
  GridFilterOptionsMap,
} from '../../utils/types';
import { GRID_FILTER_TYPE, SORT_ORDER } from '../../utils/types';
import { DEFAULT_DATE_FORMAT } from '../../utils/constants';

import DataGridTopControls from './DataGridTopControls';
import DataGridRecords from './DataGridRecords';

import { useAppSelector, useAppDispatch } from '../../hooks';

import { setGridSelections } from '../../slices/dataGrid';

interface DataGridBaseProps {
  dataGridSettings: GridSettings;
  gridData: GridData;
  filterOptionsMap?: GridFilterOptionsMap;
  customColumns?: Record<string, UserDateCellProps>;
  onAttrChange?: (val: any) => void;
  onRowClick?: (data: any) => void;
  onExport?: (data: any) => void;
}
interface DataGridPropsTypeOne extends DataGridBaseProps {
  onRowsSelect?: (rowIDList: any) => void;
  onRowEdit?: never;
}
interface DataGridPropsTypeTwo extends DataGridBaseProps {
  onRowsSelect?: never;
  onRowEdit?: (rowID: any) => void;
}

type DataGridProps = DataGridPropsTypeOne | DataGridPropsTypeTwo;

const computeFilters = (
  filterList: GridSettings['filterList'] = [],
  filterOptionsMap: GridFilterOptionsMap
) => {
  const searchColumnList: GridFilter[] = [];
  const filterColumnList: GridFilter[] = [];
  filterList.forEach((filter) => {
    if (filter.type === GRID_FILTER_TYPE.SEARCH) {
      searchColumnList.push(filter);
    } else if (filter.type === GRID_FILTER_TYPE.SELECT) {
      if (filterOptionsMap[filter.id]?.options?.length > 0) {
        filterColumnList.push({
          ...filter,
          ...filterOptionsMap[filter.id],
        });
      }
    } else {
      filterColumnList.push(filter);
    }
  });
  return { searchColumnList, filterColumnList };
};

const getDefaultFilterSelections = (filterColumnList) =>
  filterColumnList.reduce(
    (acc, filter) => ({
      ...acc,
      [filter.id]: {
        type: filter.type,
        value:
          filter.type === GRID_FILTER_TYPE.DATE
            ? {
                start: null,
                end: null,
              }
            : null,
      },
    }),
    {}
  );

const getDefaultSelections = (filterColumnList) => ({
  page: 1,
  searchString: '',
  showFilters: false,
  selectedFilters: getDefaultFilterSelections(filterColumnList),
  sortKey: null,
  sortOrder: SORT_ORDER.NONE,
});

const DataGrid = ({
  dataGridSettings: {
    dataGridID,
    clearSettingsOnReload,
    gridHeaderMap: headerMap, // *
    headerKeyList: headerList, // *
    limit = 10,
    dateFormat = DEFAULT_DATE_FORMAT,
    stylesMap = {},
    filterList = [],
    paginationLimit = 5,
    showResult = true,
  },
  gridData: {
    totalResultCount, // *
    rowList = [], // *
  },
  filterOptionsMap = {}, // opt
  customColumns = {},
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  onAttrChange = () => {}, // opt: sort, search and filter handler (break it in core component), make page 0
  onExport,
  onRowsSelect, // Only one is possible, either onRowsSelect or onRowEdit
  onRowEdit, // Only one is possible, either onRowsSelect or onRowEdit
  onRowClick,
}: DataGridProps) => {
  const dispatch = useAppDispatch();

  const { searchColumnList, filterColumnList } = computeFilters(
    filterList,
    filterOptionsMap
  );

  const {
    page,
    pageNums,
    searchString,
    showFilters,
    selectedFilters,
    sortKey,
    sortOrder,
  } = useAppSelector((state) => state.dataGrid[dataGridID] || {});

  useEffect(() => {
    if (!page || clearSettingsOnReload) {
      const defaultSelections = getDefaultSelections(filterColumnList);
      dispatchUpdatedSelections(defaultSelections);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterColumnList]);

  useEffect(() => {
    if (totalResultCount) {
      console.log('Totalcount updated');
      dispatchUpdatedSelections({ page: 1 }, totalResultCount);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalResultCount]);

  const dispatchUpdatedSelections = (
    updatedSelections,
    updatedResultCount?: number
  ) =>
    dispatch(
      setGridSelections({
        dataGridID,
        paginationLimit,
        limit,
        totalResultCount: updatedResultCount || totalResultCount,
        updatedSelections,
      })
    );

  const toggleFilters = () =>
    dispatchUpdatedSelections({ showFilters: !showFilters });

  const setSearchString = (updatedSearchString: string) =>
    dispatchUpdatedSelections({ searchString: updatedSearchString });

  const handlePageChange = (updatedPage: number) => {
    if (
      updatedPage >= 1 &&
      updatedPage <= Math.floor((totalResultCount - 1) / limit) + 1 &&
      updatedPage !== page
    ) {
      onAttrChange({
        page: updatedPage,
        selectedFilters,
        searchString,
        searchColumnList,
        ...(sortKey ? { sortKey, sortOrder } : {}),
      });
      dispatchUpdatedSelections({ page: updatedPage });
    }
  };

  const clearAllFilters = (e) => {
    e.stopPropagation();
    const defaultFilterSelections =
      getDefaultFilterSelections(filterColumnList);
    onAttrChange({
      selectedFilters: defaultFilterSelections,
      searchString,
      searchColumnList,
      page: 1,
      ...(sortKey ? { sortKey, sortOrder } : {}),
    });
    dispatchUpdatedSelections({
      page: 1,
      selectedFilters: defaultFilterSelections,
    });
  };

  const handleAttrChange = (filterType, filterID, updatedValue) => {
    const updatedFilterSelections =
      filterType !== GRID_FILTER_TYPE.SEARCH
        ? {
            ...selectedFilters,
            [filterID]: { type: filterType, value: updatedValue },
          }
        : selectedFilters;

    if (
      filterType !== GRID_FILTER_TYPE.DATE ||
      (updatedValue.start && updatedValue.end) ||
      (!updatedValue.start && !updatedValue.end)
    ) {
      onAttrChange({
        selectedFilters: updatedFilterSelections,
        searchString,
        searchColumnList,
        page: 1,
        ...(sortKey ? { sortKey, sortOrder } : {}),
      });

      dispatchUpdatedSelections({ page: 1 });
    }
    if (filterType !== GRID_FILTER_TYPE.SEARCH)
      dispatchUpdatedSelections({ selectedFilters: updatedFilterSelections });
  };

  const handleColumnSort = (
    updatedSortKey: string,
    updatedSortOrder: SORT_ORDER
  ) => {
    onAttrChange({
      ...(updatedSortKey
        ? { sortKey: updatedSortKey, sortOrder: updatedSortOrder }
        : {}),
      selectedFilters,
      searchString,
      searchColumnList,
      page: 1,
    });
    dispatchUpdatedSelections({
      sortKey: updatedSortKey,
      sortOrder: updatedSortOrder,
      page: 1,
    });
  };

  if (!page) return <div />;

  return (
    <>
      <DataGridTopControls
        totalResultCount={totalResultCount}
        currentRowCount={rowList.length}
        page={page}
        limit={limit}
        showResult={showResult}
        stylesMap={stylesMap}
        onExport={onExport}
        searchColumnList={searchColumnList}
        filterColumnList={filterColumnList}
        searchString={searchString}
        showFilters={showFilters}
        selectedFilters={selectedFilters}
        toggleFilters={toggleFilters}
        setSearchString={setSearchString}
        handleAttrChange={handleAttrChange}
        handlePageChange={handlePageChange}
        clearAllFilters={clearAllFilters}
      />
      <DataGridRecords
        headerMap={headerMap}
        headerList={headerList}
        rowList={rowList}
        stylesMap={stylesMap}
        onRowsSelect={onRowsSelect}
        onRowEdit={onRowEdit}
        onRowClick={onRowClick}
        dateFormat={dateFormat}
        customColumns={customColumns}
        page={page}
        pageNums={pageNums}
        limit={limit}
        totalResultCount={totalResultCount}
        handlePageChange={handlePageChange}
        sortKey={sortKey}
        sortOrder={sortOrder}
        handleColumnSort={handleColumnSort}
      />
    </>
  );
};

export default DataGrid;
