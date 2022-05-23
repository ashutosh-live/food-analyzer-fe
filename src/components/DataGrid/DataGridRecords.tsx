import { FC } from 'react';
import { Link } from 'react-router-dom';
import format from 'date-fns/format';
import { nanoid } from 'nanoid/non-secure';

import type { GridSettings, GridData, GridCell } from '../../utils/types';

interface DataGridCellProps {
  className: string;
  headerItem: string;
  cellData: GridCell;
  dateFormat?: string;
  customColumns: Record<string, FC<{ cellData: GridCell }>>;
}
const DataGridCell = ({
  className,
  headerItem,
  cellData,
  dateFormat,
  customColumns,
}: DataGridCellProps) => {
  const SpecificStory: FC<{ cellData: GridCell }> = customColumns[headerItem];
  return (
    <td className={className}>
      {SpecificStory ? (
        <SpecificStory cellData={{ ...cellData, dateFormat }} />
      ) : (
        <div>
          {cellData.date
            ? format(cellData.date, dateFormat || '')
            : cellData.label}
        </div>
      )}
    </td>
  );
};

interface DataGridRecordsProps {
  headerMap: GridSettings['gridHeaderMap'];
  headerList: GridSettings['headerKeyList'];
  stylesMap: GridSettings['stylesMap'];
  rowList: GridData['rowList'];
  onAttrChange?: () => void;
  onRowClick?: (rowID: number) => void;
  onRowsSelect?: (rowIDList: any) => void;
  onRowEdit?: (rowID: any) => void;
  dateFormat: string;
  customColumns: Record<string, FC<{ cellData: GridCell }>>;
}
const DataGridRecords = ({
  headerMap,
  headerList,
  rowList,
  stylesMap,
  onAttrChange,
  onRowsSelect,
  onRowEdit,
  onRowClick,
  dateFormat,
  customColumns,
}: DataGridRecordsProps) => {
  return (
    <div className="row">
      <div className="table-wrapper">
        <table className="table table-formating">
          <thead>
            <tr>
              {onRowsSelect && (
                <th>
                  <button className="btnSmall">Select All</button>
                </th>
              )}
              {headerList.map((headerItem) => (
                <th key={headerItem} className={stylesMap[headerItem]}>
                  {headerMap[headerItem].label}
                </th>
              ))}
              {onRowEdit && <th />}
            </tr>
          </thead>
          <tbody>
            {rowList?.map((rowItem) => (
              <tr
                key={rowItem.id}
                className={onRowClick ? 'clickable' : ''}
                onClick={() => onRowClick && onRowClick(rowItem)}
              >
                {onRowsSelect && (
                  <td>
                    <div className="checkbox">
                      <input type="checkbox" name="" id="one" value="" />
                      <label htmlFor="one"></label>
                    </div>
                  </td>
                )}
                {headerList.map((headerItem) => (
                  <DataGridCell
                    key={nanoid()}
                    className={
                      stylesMap[
                        `${headerItem}_${rowItem.data[headerItem].label}`
                      ]
                    }
                    customColumns={customColumns}
                    cellData={rowItem.data[headerItem]}
                    headerItem={headerItem}
                    dateFormat={dateFormat}
                  />
                ))}
                {onRowEdit && (
                  <th>
                    <button className="btnSmall">Edit</button>
                  </th>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="pagination-section">
          <ul className="pagination">
            <li className="active">
              <span>1</span>
            </li>
            <li>
              <Link to="#">2</Link>
            </li>
            <li>
              <Link to="#">3</Link>
            </li>
            <li>
              <Link to="#">4</Link>
            </li>
            <li>
              <Link to="#">5</Link>
            </li>
          </ul>
          <div className="moreBtn">
            <Link to="javascript:void(0)">Show More</Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default DataGridRecords;
