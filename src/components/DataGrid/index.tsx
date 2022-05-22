import { FC } from 'react';

import type { GridSettings, GridData } from '../../utils/types';

import DataGridTopControls from './DataGridTopControls';
import DataGridRecords from './DataGridRecords';

interface DataGridBaseProps {
  stylesMap: GridSettings['stylesMap'];
  headerMap: GridSettings['gridHeaderMap'];
  filterList: GridSettings['filterList'];
  headerList: GridData['headerKeyList'];
  totalRowCount: number;
  filterOptionsMap?: GridData['filterOptionsMap'];
  rowList?: GridData['rowList'];
  page?: GridData['page'];
  limit?: number;
  onAttrChange?: () => void;
  onRowClick?: (rowID: number) => void;
  onExport?: (data: any) => void;
  dateFormat?: string;
  customColumns?: {
    [key: string]: FC;
  };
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
  headerMap,
  headerList,
  totalRowCount,
  rowList = [],
  filterList = [],
  filterOptionsMap = {},
  page = 0,
  limit = 50,
  stylesMap = {},
  onAttrChange,
  onExport,
  onRowsSelect,
  onRowEdit,
  onRowClick,
  dateFormat = 'MM-DD-YYYY',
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
    </>
  );
};

export default DataGrid;
