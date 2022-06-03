import { Link } from 'react-router-dom';
import format from 'date-fns/format';
import { nanoid } from 'nanoid/non-secure';

import ImageLoader from '../ImageLoader';

import type {
  GridSettings,
  GridData,
  GridCell,
  UserDateCellProps,
} from '../../utils/types';

import { SORT_ORDER } from '../../utils/types';

interface DataGridCellProps {
  className: string;
  headerItem: string;
  cellData: GridCell;
  dateFormat: string;
  customColumns: Record<string, UserDateCellProps>;
}
const DataGridCell = ({
  className,
  headerItem,
  cellData,
  dateFormat,
  customColumns,
}: DataGridCellProps) => {
  const SpecificStory: UserDateCellProps = customColumns[headerItem];
  return (
    <td className={className}>
      {SpecificStory ? (
        <SpecificStory cellData={cellData} dateFormat={dateFormat} />
      ) : (
        <div>
          {cellData?.date
            ? format(+cellData.date, dateFormat || '')
            : cellData?.label || ''}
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
  customColumns: Record<string, UserDateCellProps>;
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
  page,
  pageNums,
  totalResultCount,
  limit,
  handlePageChange,
  sortOrder,
  sortKey,
  handleColumnSort,
}: DataGridRecordsProps) => {
  const onColumnSort = (headerKey, sortable) => {
    if (sortable) {
      if (sortKey !== headerKey) {
        handleColumnSort(headerKey, SORT_ORDER.ASC);
      } else if (sortOrder === SORT_ORDER.ASC) {
        handleColumnSort(headerKey, SORT_ORDER.DESC);
      } else {
        handleColumnSort(null, SORT_ORDER.NONE);
      }
    }
  };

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
                <th
                  key={headerItem}
                  className={`${stylesMap[headerItem]} ${
                    headerMap[headerItem].sortable ? 'sortable' : ''
                  }`}
                  onClick={() =>
                    onColumnSort(
                      headerMap[headerItem].sortKey || headerItem,
                      headerMap[headerItem].sortable
                    )
                  }
                >
                  {headerMap[headerItem].label}
                  {(sortKey === headerMap[headerItem].sortKey ||
                    sortKey === headerItem) && (
                    <ImageLoader
                      name={
                        sortOrder === SORT_ORDER.ASC
                          ? 'up-arrow-black.svg'
                          : 'down-arrow-black.svg'
                      }
                    />
                  )}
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
                        `${headerItem}_${rowItem.data[headerItem]?.label} `
                      ]
                    }
                    customColumns={customColumns}
                    cellData={rowItem.data[headerItem]}
                    headerItem={headerItem}
                    dateFormat={dateFormat}
                  />
                ))}
                {onRowEdit && (
                  <td>
                    <Link
                      to=""
                      className="btnSmall"
                      onClick={() => onRowEdit(rowItem)}
                    >
                      Edit
                    </Link>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {totalResultCount > limit && (
          <div className="pagination-section">
            <ul className="pagination">
              {pageNums.map((pageNum) => (
                /* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */
                <li
                  className={page + 1 === pageNum ? 'active' : ''}
                  onClick={() => handlePageChange(pageNum - 1)}
                  key={pageNum}
                >
                  {page + 1 === pageNum ? (
                    <span>{pageNum}</span>
                  ) : (
                    <Link to="#">{pageNum}</Link>
                  )}
                </li>
              ))}
            </ul>
            {/* <div className="moreBtn">
              <Link to="javascript:void(0)">Show More</Link>
            </div> */}
          </div>
        )}
      </div>
    </div>
  );
};
export default DataGridRecords;
