import { FC } from 'react';

import type { GridSettings, GridData, GridCell } from '../../utils/types';
import { DEFAULT_DATE_FORMAT } from '../../utils/constants';

import DataGridTopControls from './DataGridTopControls';
import DataGridRecords from './DataGridRecords';

interface DataGridBaseProps {
  headerMap: GridSettings['gridHeaderMap'];
  filterList: GridSettings['filterList'];
  headerList: GridSettings['headerKeyList'];
  totalRowCount: number;
  stylesMap?: GridSettings['stylesMap'];
  filterOptionsMap?: GridData['filterOptionsMap'];
  rowList?: GridData['rowList'];
  page?: GridData['page'];
  limit?: number;
  onAttrChange?: (val: any) => void;
  onRowClick?: (data: any) => void;
  onExport?: (data: any) => void;
  dateFormat?: string;
  customColumns?: Record<string, FC<{ cellData: GridCell }>>;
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
  totalRowCount, // *
  rowList = [], // *
  filterList = [],
  filterOptionsMap = {}, // opt
  page = 0,
  limit = 50,
  stylesMap = {},
  onAttrChange, // opt, sort, search and filter handler (break in to in core component)
  onExport,
  onRowsSelect, // Only one is possible, either onRowsSelect or onRowEdit
  onRowEdit, // Only one is possible, either onRowsSelect or onRowEdit
  onRowClick,
  dateFormat = DEFAULT_DATE_FORMAT,
  customColumns = {},
}: DataGridProps) => {
  return (
    <>
      <DataGridTopControls
        totalRowCount={totalRowCount}
        currentRowCount={rowList.length}
        filterList={filterList}
        filterOptionsMap={filterOptionsMap}
        page={page}
        limit={limit}
        stylesMap={stylesMap}
        onAttrChange={onAttrChange}
        onExport={onExport}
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
