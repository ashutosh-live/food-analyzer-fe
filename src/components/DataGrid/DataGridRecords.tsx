import { FC } from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';

import type { GridSettings, GridData } from '../../utils/types';

const DataGridCell = ({
  stylesMap,
  customColumns,
  headerItem,
  cellValue,
  dateFormat,
}) => {
  const SpecificStory = customColumns[headerItem];
  return (
    <td>
      {SpecificStory ? (
        <SpecificStory
          key={headerItem}
          dateFormat={dateFormat}
          {...cellValue}
        />
      ) : (
        <div className={stylesMap[cellValue.id] || ''}>
          {cellValue.date
            ? moment(cellValue.date).format(dateFormat)
            : cellValue.label}
        </div>
      )}
    </td>
  );
};

interface DataGridRecordsProps {
  headerMap: GridSettings['gridHeaderMap'];
  headerList: GridData['headerKeyList'];
  stylesMap?: GridSettings['stylesMap'];
  rowList?: GridData['rowList'];
  onAttrChange?: () => void;
  onRowClick?: (rowID: number) => void;
  dateFormat?: string;
  customColumns: {
    [key: string]: FC;
  };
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
                <th key={headerItem}>{headerMap[headerItem].label}</th>
              ))}
              {onRowEdit && <th />}
            </tr>
          </thead>
          <tbody>
            {rowList?.map((rowItem) => (
              <tr key={rowItem.id}>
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
                    key={headerItem}
                    stylesMap={stylesMap}
                    customColumns={customColumns}
                    cellValue={rowItem[headerItem].value}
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
