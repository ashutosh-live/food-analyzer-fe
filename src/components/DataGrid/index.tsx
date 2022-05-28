import { useState } from 'react';

import type {
  GridSettings,
  GridData,
  UserDateCellProps,
  GridFilter,
  GridFilterOptionsMap,
} from '../../utils/types';
import { GRID_FILTER_TYPE } from '../../utils/types';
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
  currentPage,
  paginationLimit,
  totalResultCount,
  limit,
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

const setInitialFilterOptions = (filterColumnList) =>
  filterColumnList.reduce(
    (acc, filter) => ({
      ...acc,
      [filter.id]:
        filter.type === GRID_FILTER_TYPE.DATE
          ? {
              start: null,
              end: null,
            }
          : 'none',
    }),
    {}
  );

const DataGrid = ({
  dataGridSettings: {
    gridHeaderMap: headerMap, // *
    headerKeyList: headerList, // *
    limit = 50,
    dateFormat = DEFAULT_DATE_FORMAT,
    stylesMap = {},
    filterList = [],
    paginationLimit = 5,
    showResults = true,
  },
  gridData: {
    totalResultCount, // *
    rowList = [], // *
    page: serverPage,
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

  const [page, setPage] = useState(serverPage);
  const [searchString, setSearchString] = useState('');
  const [filtersActive, toggleFilters] = useState(false);
  const [filterOptions, setFilterOptions] = useState(
    setInitialFilterOptions(filterColumnList)
  );
  const [pageNums, setPageNums] = useState(
    pickPageNums(page + 1, paginationLimit, totalResultCount, limit)
  );

  const handlePageChange = (updatedPage) => {
    if (
      updatedPage >= 0 &&
      updatedPage <= Math.floor((totalResultCount - 1) / limit) &&
      updatedPage !== page
    ) {
      onAttrChange({
        filterOptions,
        searchString,
        searchColumnList,
        page: updatedPage,
      });
      setPageNums(
        pickPageNums(
          page + 1,
          paginationLimit,
          totalResultCount,
          limit,
          updatedPage + 1
        )
      );
      setPage(updatedPage);
    }
  };

  const handleAttrChange = (filterType, filterID, updatedValue) => {
    const updatedFilterOptions = filterID
      ? { ...filterOptions, [filterID]: updatedValue }
      : filterOptions;

    if (
      filterType !== GRID_FILTER_TYPE.DATE ||
      (updatedValue.start && updatedValue.end) ||
      (!updatedValue.start && !updatedValue.end)
    ) {
      onAttrChange({
        filterOptions: updatedFilterOptions,
        searchString,
        searchColumnList,
        page: 0,
      });
      setPageNums(
        pickPageNums(page + 1, paginationLimit, totalResultCount, limit)
      );
      setPage(0);
    }
    if (filterType !== GRID_FILTER_TYPE.SEARCH)
      setFilterOptions(updatedFilterOptions);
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
        filterOptions={filterOptions}
        toggleFilters={toggleFilters}
        setSearchString={setSearchString}
        handleAttrChange={handleAttrChange}
        handlePageChange={handlePageChange}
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
      />
    </>
  );
};

export default DataGrid;
