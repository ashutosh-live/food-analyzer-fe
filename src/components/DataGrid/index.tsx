import { useState } from 'react';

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

const pickPageNums = (
  paginationLimit,
  totalResultCount,
  limit,
  currentPage = 1,
  selectedPage = 1
) => {
  const totalPages = Math.ceil(totalResultCount / limit);

  if (totalPages <= paginationLimit)
    return Array.from(Array(totalPages), (e, i) => i + 1);

  if (selectedPage <= currentPage) {
    if (selectedPage - paginationLimit < 1)
      return Array.from(Array(paginationLimit), (e, i) => i + 1);

    return Array.from(
      Array(paginationLimit),
      (e, i) => i + selectedPage - paginationLimit + 2
    );
  }

  return Array.from(
    Array(
      selectedPage + paginationLimit - 1 > totalPages
        ? totalPages - selectedPage + 2
        : paginationLimit
    ),
    (e, i) => i + selectedPage - 1
  );
};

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

const DataGrid = ({
  dataGridSettings: {
    gridHeaderMap: headerMap, // *
    headerKeyList: headerList, // *
    limit = 10,
    dateFormat = DEFAULT_DATE_FORMAT,
    stylesMap = {},
    filterList = [],
    paginationLimit = 5,
    showResults = true,
  },
  gridData: {
    totalResultCount, // *
    rowList = [], // *
  },
  filterOptionsMap = {}, // opt
  customColumns = {},
  onAttrChange, // opt: sort, search and filter handler (break it in core component), make page 0
  onExport,
  onRowsSelect, // Only one is possible, either onRowsSelect or onRowEdit
  onRowEdit, // Only one is possible, either onRowsSelect or onRowEdit
  onRowClick,
}: DataGridProps) => {
  const { searchColumnList, filterColumnList } = computeFilters(
    filterList,
    filterOptionsMap
  );

  const [page, setPage] = useState(0);
  const [searchString, setSearchString] = useState('');
  const [filtersActive, toggleFilters] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState(
    getDefaultFilterSelections(filterColumnList)
  );
  const [pageNums, setPageNums] = useState(
    pickPageNums(paginationLimit, totalResultCount, limit, 1)
  );
  const [sortOrder, setSortOrder] = useState(SORT_ORDER.NONE);
  const [sortKey, setSortKey] = useState(null);

  const handlePageChange = (updatedPage) => {
    if (
      updatedPage >= 0 &&
      updatedPage <= Math.floor((totalResultCount - 1) / limit) &&
      updatedPage !== page
    ) {
      onAttrChange({
        page: updatedPage,
        selectedFilters,
        searchString,
        searchColumnList,
        ...(sortKey ? { sortKey, sortOrder } : {}),
      });
      setPageNums(
        pickPageNums(
          paginationLimit,
          totalResultCount,
          limit,
          page + 1,
          updatedPage + 1
        )
      );
      setPage(updatedPage);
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
      page: 0,
      ...(sortKey ? { sortKey, sortOrder } : {}),
    });
    setPageNums(pickPageNums(paginationLimit, totalResultCount, limit));
    setPage(0);
    setSelectedFilters(defaultFilterSelections);
  };

  const handleAttrChange = (filterType, filterID, updatedValue) => {
    const updatedFilterSelections = filterID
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
        page: 0,
        ...(sortKey ? { sortKey, sortOrder } : {}),
      });
      setPageNums(pickPageNums(paginationLimit, totalResultCount, limit));
      setPage(0);
    }
    if (filterType !== GRID_FILTER_TYPE.SEARCH)
      setSelectedFilters(updatedFilterSelections);
  };

  const handleColumnSort = (updatedSortKey, updatedSortOrder) => {
    onAttrChange({
      ...(updatedSortKey
        ? { sortKey: updatedSortKey, sortOrder: updatedSortOrder }
        : {}),
      selectedFilters,
      searchString,
      searchColumnList,
      page: 0,
    });
    setSortKey(updatedSortKey);
    setSortOrder(updatedSortOrder);
    setPageNums(pickPageNums(paginationLimit, totalResultCount, limit));
    setPage(0);
  };

  return (
    <>
      <DataGridTopControls
        totalResultCount={totalResultCount}
        currentRowCount={rowList.length}
        filterList={filterList}
        filterOptionsMap={filterOptionsMap}
        page={page}
        limit={limit}
        showResults={showResults}
        stylesMap={stylesMap}
        onExport={onExport}
        searchColumnList={searchColumnList}
        filterColumnList={filterColumnList}
        searchString={searchString}
        filtersActive={filtersActive}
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
        onAttrChange={onAttrChange}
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
