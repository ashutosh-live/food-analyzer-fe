import { useState } from 'react';

import type {
  GridSettings,
  GridData,
  UserDateCellProps,
  GridFilter,
} from '../../utils/types';
import { GRID_FILTER_TYPE } from '../../utils/types';
import { DEFAULT_DATE_FORMAT } from '../../utils/constants';

import DataGridTopControls from './DataGridTopControls';
import DataGridRecords from './DataGridRecords';

const computeFilters = (
  filterList: GridSettings['filterList'],
  filterOptionsMap: GridData['filterOptionsMap']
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

interface DataGridBaseProps {
  headerMap: GridSettings['gridHeaderMap'];
  filterList: GridSettings['filterList'];
  headerList: GridSettings['headerKeyList'];
  totalResultCount: number;
  stylesMap?: GridSettings['stylesMap'];
  filterOptionsMap?: GridData['filterOptionsMap'];
  rowList?: GridData['rowList'];
  page?: GridData['page'];
  limit?: number;
  onAttrChange?: (val: any) => void;
  onRowClick?: (data: any) => void;
  onExport?: (data: any) => void;
  dateFormat?: string;
  sortable?: boolean;
  customColumns?: Record<string, UserDateCellProps>;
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

const DataGrid = ({
  headerMap, // *
  headerList, // *
  totalResultCount, // *
  rowList = [], // *
  filterList = [],
  filterOptionsMap = {}, // opt
  page: serverPage = 0,
  limit = 50,
  stylesMap = {},
  onAttrChange, // opt: sort, search and filter handler (break it in core component), make page 0
  onExport,
  onRowsSelect, // Only one is possible, either onRowsSelect or onRowEdit
  onRowEdit, // Only one is possible, either onRowsSelect or onRowEdit
  onRowClick,
  dateFormat = DEFAULT_DATE_FORMAT,
  customColumns = {},
  sortable = false,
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

  const handlePageChange = (updatedPage) => {
    if (
      updatedPage >= 0 &&
      updatedPage <= Math.floor((totalResultCount - 1) / limit)
    ) {
      onAttrChange({
        filterOptions,
        searchString,
        searchColumnList,
        page: updatedPage,
      });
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
        sortable={sortable}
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
      />
    </>
  );
};

export default DataGrid;
