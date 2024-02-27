/* eslint-disable eslint-comments/disable-enable-pair */
/* eslint-disable @typescript-eslint/no-empty-function */
import { useEffect, useCallback } from 'react';
import { debounce } from 'underscore';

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

import {
  setGridSelections,
  manageResultCountUpdate,
} from '../../slices/dataGrid';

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
  onIconDelete?: never;
  onIconPlus?: never;
  onIconView?: never;
  onIconLink?: never;
  onIconEdit?: never;
}
interface DataGridPropsTypeTwo extends DataGridBaseProps {
  onRowsSelect?: never;
  onRowEdit?: (rowID: any) => void;
  onIconDelete?: (rowID: any) => void;
  onIconPlus?: (rowID: any) => void;
  onIconEdit?: (rowID: any) => void;
  onIconView?: (rowID: any) => void;
  onIconLink?: (rowID: any) => void;
}

type DataGridProps = DataGridPropsTypeOne | DataGridPropsTypeTwo;

export const computeFilters = (
  filterList: GridSettings['filterList'] = [],
  filterOptionsMap: GridFilterOptionsMap = {}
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

const getDefaultSelections = () => ({
  page: 1,
  totalResultCount: 0,
  searchString: '',
  showFilters: false,
  selectedFilters: {},
  sortKey: null,
  sortOrder: SORT_ORDER.NONE,
});

let searchColumnList: GridFilter[] = [];
let filterColumnList: GridFilter[] = [];

const DataGrid = ({
  dataGridSettings: {
    dataGridID,
    dataGridClass,
    clearSettingsOnReload,
    gridHeaderMap: headerMap, // *
    headerKeyList: headerList, // *
    limit = 10,
    dateFormat = DEFAULT_DATE_FORMAT,
    stylesMap = {},
    filterList = [],
    paginationLimit = 5,
    showResult = true,
    showTitle = false,
    title = '',
  },
  gridData: {
    totalResultCount, // *
    rowList = [], // *
  },
  filterOptionsMap = {}, // opt
  customColumns = {},
  selectedRowList,
  selectionType,
  onAttrChange = () => {}, // opt: sort, search and filter handler (break it in core component), make page 0
  onExport,
  onRowsSelect, // Only one is possible, either onRowsSelect or onRowEdit
  onRowEdit, // Only one is possible, either onRowsSelect or onRowEdit
  onIconDelete, // Only one is possible, either onRowsSelect or onRowEdit
  onIconView,
  onIconLink,
  onIconEdit,
  onIconPlus,
  onRowClick,
}: DataGridProps) => {
  const dispatch = useAppDispatch();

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
      dispatchUpdatedSelections(getDefaultSelections());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const computedFilters = computeFilters(filterList, filterOptionsMap);
    searchColumnList = computedFilters.searchColumnList;
    filterColumnList = computedFilters.filterColumnList;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterOptionsMap]);

  useEffect(() => {
    dispatch(
      manageResultCountUpdate({
        dataGridID,
        paginationLimit,
        limit,
        totalResultCount,
      })
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalResultCount]);

  const dispatchUpdatedSelections = (updatedSelections) =>
    dispatch(
      setGridSelections({
        dataGridID,
        paginationLimit,
        limit,
        updatedSelections,
      })
    );

  const toggleFilters = () =>
    dispatchUpdatedSelections({ showFilters: !showFilters });

  const handleSearch = (updatedSearchString: string) => {
    dispatchUpdatedSelections({ searchString: updatedSearchString, page: 1 });
    onRowsSelect && onRowsSelect([]);
    handleSearchCallback(updatedSearchString);
  };

  const handleSearchCallback = useCallback(
    debounce((updatedSearchString) => {
      onAttrChange({
        selectedFilters,
        searchString: updatedSearchString,
        searchColumnList,
        page: 1,
        ...(sortKey ? { sortKey, sortOrder } : {}),
      });
    }, 500),
    [selectedFilters, sortKey, sortOrder, searchColumnList]
  );

  const handlePageChange = (updatedPage: number) => {
    if (
      updatedPage >= 1 &&
      updatedPage <= Math.floor((totalResultCount - 1) / limit) + 1 &&
      updatedPage !== page
    ) {
      onRowsSelect && onRowsSelect([]);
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
    onRowsSelect && onRowsSelect([]);
    onAttrChange({
      selectedFilters: {},
      searchString,
      searchColumnList,
      page: 1,
      ...(sortKey ? { sortKey, sortOrder } : {}),
    });
    dispatchUpdatedSelections({
      page: 1,
      selectedFilters: {},
    });
  };

  const handleAttrChange = (filterType, filterID, updatedValue) => {
    onRowsSelect && onRowsSelect([]);
    const updatedFilterSelections = {
      ...selectedFilters,
      [filterID]: { type: filterType, value: updatedValue },
    };

    // This complete condition is added because react-datepicker triggers for both start and end date selection
    // and we do not want to notify the parent component if only one date is selected.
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
    dispatchUpdatedSelections({ selectedFilters: updatedFilterSelections });
  };

  const handleColumnSort = (
    updatedSortKey: string,
    updatedSortOrder: SORT_ORDER
  ) => {
    onRowsSelect && onRowsSelect([]);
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
    <div id={dataGridID} className={dataGridClass}>
      <DataGridTopControls
        stylesMap={stylesMap}
        totalResultCount={totalResultCount}
        page={page}
        limit={limit}
        showResult={showResult}
        showTitle={showTitle}
        title={title}
        showFilters={showFilters}
        searchString={searchString}
        searchColumnList={searchColumnList}
        filterColumnList={filterColumnList}
        selectedFilters={selectedFilters}
        onExport={onExport}
        toggleFilters={toggleFilters}
        handleSearch={handleSearch}
        handleAttrChange={handleAttrChange}
        handlePageChange={handlePageChange}
        clearAllFilters={clearAllFilters}
      />
      <DataGridRecords
        headerMap={headerMap}
        headerList={headerList}
        rowList={rowList}
        stylesMap={stylesMap}
        selectionType={selectionType}
        selectedRowList={selectedRowList}
        onRowsSelect={onRowsSelect}
        onRowEdit={onRowEdit}
        onIconDelete={onIconDelete}
        onIconPlus={onIconPlus}
        onIconView={onIconView}
        onIconLink={onIconLink}
        onIconEdit={onIconEdit}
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
    </div>
  );
};

export default DataGrid;
