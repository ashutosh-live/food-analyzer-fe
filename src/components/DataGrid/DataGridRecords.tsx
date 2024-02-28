import { Link } from 'react-router-dom';
import format from 'date-fns/format';

import ImageLoader from '../ImageLoader';
import { Tooltip } from 'react-tooltip';
import type {
  GridSettings,
  GridData,
  GridCell,
  UserDateCellProps,
  LookUp,
} from '../../utils/types';

import { SORT_ORDER } from '../../utils/types';

interface DataGridCellProps {
  className: string;
  headerItem: string;
  cellData: GridCell;
  dateFormat: string;
  customColumns: Record<string, UserDateCellProps>;
  headerClass: string;
}

const DataGridCell = ({
  className,
  headerItem,
  cellData,
  dateFormat,
  customColumns,
  headerClass,
}: DataGridCellProps) => {
  const SpecificStory: UserDateCellProps = customColumns[headerItem];
  return (
    <td className={headerClass ? headerClass : ''}>
      {SpecificStory ? (
        <SpecificStory cellData={cellData} dateFormat={dateFormat} />
      ) : (
        <div className={className}>
          {cellData?.date
            ? format(+cellData.date, dateFormat || '')
            : cellData?.label || ''}
          {cellData?.toolTip && cellData.toolTip.length > 0 && (
            <div className="company-name">
              <Link to="#">
                <ImageLoader
                  className="imgFirst img-fluid"
                  name="view-icon-new.png"
                  alt=""
                  title=""
                />
              </Link>
              <div className="toolTip">
                <div>
                  {cellData.toolTip &&
                    cellData.toolTip.map((obj, index) => (
                      <>
                        <span key={index}>{obj.label}</span>
                        <br />
                      </>
                    ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </td>
  );
};

const checkRowListsEqual = (rowList1, rowList2) =>
  rowList1.length === rowList2.length &&
  rowList1.every(({ id: idRow1 }) =>
    rowList2.find(({ id: idRow2 }) => idRow1 === idRow2)
  );

interface DataGridRecordsProps {
  headerMap: GridSettings['gridHeaderMap'];
  headerList: GridSettings['headerKeyList'];
  stylesMap: GridSettings['stylesMap'];
  rowList: GridData['rowList'];
  onRowClick?: (rowID: number) => void;
  onRowsSelect?: (rowIDList: any) => void;
  onRowEdit?: (rowID: any) => void;
  onIconDelete?: (rowID: any) => void;
  onIconPlus?: (rowID: any) => void;
  onIconView?: (rowID: any) => void;
  onIconLink?: (rowID: any) => void;
  onIconEdit?: (rowID: any) => void;
  dateFormat: string;
  customColumns: Record<string, UserDateCellProps>;
  page?: number;
  pageNums?: number;
  totalResultCount?: number;
  limit?: number;
  sortOrder?: string;
  sortKey?: string;
  handlePageChange?: (pageNum: number) => void;
  selectionType: string;
  selectedRowList: string;
}
const DataGridRecords = ({
  headerMap,
  headerList,
  rowList,
  stylesMap,
  selectionType,
  selectedRowList,
  onRowsSelect,
  onRowClick,
  onRowEdit,
  onIconDelete,
  onIconPlus,
  onIconView,
  onIconLink,
  onIconEdit,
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

  const handleSelectAll = () => {
    onRowsSelect(checkRowListsEqual(rowList, selectedRowList) ? [] : rowList);
  };

  const onRowSelectionChange = (e, rowItem) => {
    onRowsSelect(
      selectedRowList.find(({ id }) => id === rowItem.id)
        ? selectedRowList.filter(({ id }) => id !== rowItem.id)
        : [...selectedRowList, rowItem]
    );
  };

  return (
    <div className="row">
      <div className="table-wrapper">
        <table className="table table-formating">
          <thead>
            <tr>
              {onRowsSelect && selectionType === 'checkbox' && (
                <th>
                  <button className="btnSmall" onClick={handleSelectAll}>
                    {`Select ${
                      checkRowListsEqual(rowList, selectedRowList)
                        ? 'None'
                        : 'All'
                    }`}
                  </button>
                </th>
              )}
              {onRowsSelect && selectionType === 'radio' && <th></th>}
              {headerList.map((headerItem) => (
                <th
                  key={headerItem}
                  className={`${
                    stylesMap[headerItem] ? stylesMap[headerItem] : ''
                  } ${headerMap[headerItem].sortable ? 'sortable' : ''}`}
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
              {(onRowEdit ||
                onIconDelete ||
                onIconView ||
                onIconLink ||
                onIconEdit ||
                onIconPlus) && <th />}
            </tr>
          </thead>
          <tbody>
            {rowList && (
              <>
                {rowList.length > 0 ? (
                  rowList?.map((rowItem, index) => (
                    <tr
                      key={`${rowItem.id}-${index}`}
                      className={`${onRowClick ? 'clickable' : ''} ${
                        rowItem.active ? 'active' : ''
                      }`}
                      onClick={() => onRowClick && onRowClick(rowItem)}
                    >
                      {onRowsSelect && selectionType === 'checkbox' && (
                        <td onClick={(e) => e.stopPropagation()} aria-hidden>
                          <div className="checkbox">
                            <input
                              id={rowItem.id.toString()}
                              type="checkbox"
                              checked={
                                !!selectedRowList.find(
                                  ({ id }) => id === rowItem.id
                                )
                              }
                              onChange={(e) => onRowSelectionChange(e, rowItem)}
                            />
                            <label htmlFor={rowItem.id}></label>
                          </div>
                        </td>
                      )}
                      {onRowsSelect && selectionType === 'radio' && (
                        <td onClick={(e) => e.stopPropagation()} aria-hidden>
                          <div className="radio">
                            <input
                              id={rowItem.id.toString()}
                              type="radio"
                              name="radio_gp"
                              onChange={() =>
                                onRowsSelect && onRowsSelect(rowItem)
                              }
                            />
                            <label htmlFor={rowItem.id}></label>
                          </div>
                        </td>
                      )}
                      {headerList.map((headerItem) => (
                        <DataGridCell
                          key={headerItem}
                          className={
                            stylesMap
                              ? stylesMap[
                                  `${headerItem}_${rowItem.data[
                                    headerItem
                                  ]?.label
                                    ?.replace(/ /g, '')
                                    .toLowerCase()}`
                                ]
                              : ''
                          }
                          customColumns={customColumns}
                          cellData={rowItem.data[headerItem]}
                          headerItem={headerItem}
                          dateFormat={dateFormat}
                          headerClass={
                            stylesMap && stylesMap[`header_${headerItem}`]
                              ? stylesMap[`header_${headerItem}`]
                              : ''
                          }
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
                      {(onIconEdit ||
                        onIconView ||
                        onIconDelete ||
                        onIconLink ||
                        onIconPlus) && (
                        <td>
                          <ul className="action-Icon">
                            {onIconPlus && (
                              <li>
                                <Link
                                  to=""
                                  className="tableBtnNew"
                                  onClick={() => onIconPlus(rowItem)}
                                >
                                  <ImageLoader
                                    name="plus-icon.svg"
                                    alt="plus-icon.svg"
                                    className="small-icon"
                                  />
                                </Link>
                              </li>
                            )}
                            {onIconLink && (
                              <li>
                                <Link
                                  to=""
                                  className="tableBtnNew"
                                  onClick={() => onIconLink(rowItem)}
                                  data-tooltip-id="onIconLink"
                                  data-tooltip-content="Link To Additive"
                                >
                                  <ImageLoader
                                    name="link-icon.png"
                                    alt="link-icon.png"
                                    className="small-icon bigIcon"
                                  />
                                </Link>
                                <Tooltip
                                  id="onIconLink"
                                  style={{
                                    backgroundColor: 'rgb(127, 181, 64)',
                                    color: '#222',
                                  }}
                                ></Tooltip>
                              </li>
                            )}
                            {onIconView && (
                              <li>
                                <Link
                                  to=""
                                  className="tableBtnNew"
                                  onClick={() => onIconView(rowItem)}
                                  data-tooltip-id="onIconView"
                                  data-tooltip-content="View"
                                >
                                  <ImageLoader
                                    name="view-icon.png"
                                    alt="view-icon.png"
                                    className="small-icon bigIcon"
                                  />
                                </Link>
                                <Tooltip
                                  id="onIconView"
                                  style={{
                                    backgroundColor: 'rgb(127, 181, 64)',
                                    color: '#222',
                                  }}
                                ></Tooltip>
                              </li>
                            )}
                            {onIconEdit && (
                              <li>
                                <Link
                                  to=""
                                  className="tableBtnNew"
                                  onClick={() => onIconEdit(rowItem)}
                                  data-tooltip-id="onIconEdit"
                                  data-tooltip-content="Edit"
                                >
                                  <ImageLoader
                                    name="edit.svg"
                                    alt="edit.svg"
                                    className="small-icon"
                                  />
                                </Link>
                                <Tooltip
                                  id="onIconEdit"
                                  style={{
                                    backgroundColor: 'rgb(127, 181, 64)',
                                    color: '#222',
                                  }}
                                ></Tooltip>
                              </li>
                            )}
                            {onIconDelete && (
                              <li>
                                <Link
                                  to=""
                                  className="tableBtnNew"
                                  onClick={() => onIconDelete(rowItem)}
                                  data-tooltip-id="onIconDelete"
                                  data-tooltip-content="Delete"
                                >
                                  <ImageLoader
                                    name="dlt.svg"
                                    alt="dlt.svg"
                                    className="small-icon"
                                  />
                                </Link>
                                <Tooltip
                                  id="onIconDelete"
                                  style={{
                                    backgroundColor: 'rgb(127, 181, 64)',
                                    color: '#222',
                                  }}
                                ></Tooltip>
                              </li>
                            )}
                          </ul>
                        </td>
                      )}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={
                        headerList.length +
                        (onRowsSelect ? 1 : 0) +
                        (onRowEdit ? 1 : 0) +
                        (onIconView ? 1 : 0) +
                        (onIconLink ? 1 : 0) +
                        (onIconEdit ? 1 : 0) +
                        (onIconPlus ? 1 : 0) +
                        (onIconDelete ? 1 : 0)
                      }
                    >
                      <span>No Records found</span>
                    </td>
                  </tr>
                )}
              </>
            )}
            {}
          </tbody>
        </table>
        {totalResultCount > limit && (
          <div className="pagination-section">
            <ul className="pagination">
              {pageNums.map((pageNum) => (
                /* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */
                <li
                  className={page === pageNum ? 'active' : ''}
                  onClick={() => handlePageChange(pageNum)}
                  key={pageNum}
                >
                  {page === pageNum ? (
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
