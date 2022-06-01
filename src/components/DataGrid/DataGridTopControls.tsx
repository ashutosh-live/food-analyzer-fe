/* eslint-disable eslint-comments/disable-enable-pair */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable jsx-a11y/label-has-associated-control */
import { Link } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import { nanoid } from 'nanoid/non-secure';

import ImageLoader from '../ImageLoader';
import type { GridSettings, GridData, GridFilter } from '../../utils/types';
import { GRID_FILTER_TYPE } from '../../utils/types';

interface DataGridTopControlsProps {
  stylesMap: GridSettings['stylesMap'];
  totalResultCount: number;
  currentRowCount: number;
  page: number;
  limit: number;
  onExport?: (data: any) => void;
}

const DataGridTopControls = ({
  stylesMap,
  totalResultCount,
  currentRowCount,
  page,
  limit,
  showResults,
  onExport,
  clearAllFilters,
  searchColumnList,
  filterColumnList,
  searchString,
  filtersActive,
  filterOptions,
  toggleFilters,
  setSearchString,
  handleAttrChange,
  handlePageChange,
  sortable,
}: DataGridTopControlsProps) => {
  const handleSelectChange = (
    e: React.ChangeEvent<HTMLSelectElement>,
    filter: GridFilter
  ) => {
    handleAttrChange(filter.type, filter.id, e.currentTarget.value);
  };

  const handleDateChange = (dates, filter) => {
    const { start, end } = filterOptions[filter.id];
    if (dates || !start || !end) {
      const [updatedStart, updatedEnd] = dates || [null, null];
      handleAttrChange(filter.type, filter.id, {
        start: updatedStart,
        end: updatedEnd,
      });
    }
  };

  return (
    <>
      <div className="filterContainer">
        <div className="filterSection">
          {searchColumnList.length > 0 && (
            <div className="main-search">
              <input
                type="text"
                value={searchString}
                placeholder={`Search ${searchColumnList
                  .map((searchColumn: GridFilter) => searchColumn.label)
                  .join(', ')}`}
                onChange={(e) => setSearchString(e.currentTarget.value)}
              />
              <button onClick={() => handleAttrChange(GRID_FILTER_TYPE.SEARCH)}>
                <ImageLoader
                  className="imgFirst img-fluid"
                  name="search-icon.svg"
                />
              </button>
            </div>
          )}
          {filterColumnList.length > 0 && (
            <div className="filterBtn">
              <button
                className={filtersActive ? 'active' : ''}
                onClick={() => toggleFilters(!filtersActive)}
              >
                <span>
                  <ImageLoader className="imgFirst" name="Filter.svg" />
                  <ImageLoader className="imghover" name="Filter-green.svg" />
                </span>
                <label>Filters</label>
                {Object.keys(filterOptions).length > 0 && (
                  <Link
                    to="#"
                    className="clearFilter"
                    onClick={clearAllFilters}
                  >
                    <ImageLoader
                      className="imgFirst img-fluid"
                      name="clear-filters.svg"
                    />
                  </Link>
                )}
              </button>
            </div>
          )}
          {showResults && (
            <div className="totalResults">
              <span>{totalResultCount} Results</span>
            </div>
          )}
        </div>
        <div className="results-right-side">
          <ul className="rightOption">
            {/* {onExport && (
              <li>
                <Link className="downloadIcon" to="#">
                  <span>
                    <ImageLoader
                      className="imgFirst img-fluid"
                      name="upload.svg"
                    />
                    <ImageLoader
                      className="imghover img-fluid"
                      name="upload-green.svg"
                    />
                  </span>
                </Link>
                <ol className="user-image-timeline">
                  <li className="centering-line"></li>
                  <li className="item-timeline">
                    <div className="inner-content">
                      <div className="imageDropper">
                        <div className="dragDrop-img">
                          <div className="drop-uploadSec">
                            <div className="drop-uploadBtn-Sec">
                              <ul>
                                <li>
                                  <div className="imageDropperNew">
                                    <Link to="#">
                                      <div className="dropText">
                                        Choose File
                                      </div>
                                    </Link>
                                    <input
                                      accept="image/*"
                                      type="file"
                                      style={{ display: 'none' }}
                                    />
                                  </div>
                                </li>
                              </ul>
                            </div>
                            <div className="divider">
                              <span>or</span>
                            </div>
                            <div className="drop-uploadText">
                              Drag and drop
                              <br /> your CSV file here.
                            </div>
                          </div>
                        </div>
                        <input
                          accept="image/*"
                          type="file"
                          style={{ display: 'none' }}
                        />
                      </div>
                    </div>
                  </li>
                </ol>
              </li>
            )} */}
            {totalResultCount > limit && (
              <li>
                <Link
                  to=""
                  className={page <= 0 ? 'disable' : ''}
                  onClick={() => handlePageChange(page - 1)}
                >
                  <span>
                    <ImageLoader
                      className="imgFirst img-fluid"
                      name="left-arrow-deactive.svg"
                    />
                    <ImageLoader
                      className="imghover img-fluid"
                      name="left-arrow-active.svg"
                    />
                  </span>
                </Link>
                <span>{`${page * limit + 1}-${
                  page * limit + currentRowCount
                } results`}</span>
                <Link
                  to=""
                  className={
                    page + 1 <= Math.floor((totalResultCount - 1) / limit)
                      ? ''
                      : 'disable'
                  }
                  onClick={() => handlePageChange(page + 1)}
                >
                  <span>
                    <ImageLoader
                      className="imgFirst img-fluid"
                      name="right-arrow-deactive.svg"
                    />
                    <ImageLoader
                      className="imghover img-fluid"
                      name="right-arrow-active.svg"
                    />
                  </span>
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
      {filtersActive && (
        <div className="filter-listing">
          <ul className="filterType">
            {filterColumnList.map((gridFilter: GridFilter) =>
              gridFilter.type === GRID_FILTER_TYPE.SELECT ? (
                <li
                  className={stylesMap[`f_${gridFilter.id}`]}
                  key={gridFilter.id}
                >
                  <label>{gridFilter.label}</label>
                  <select
                    value={filterOptions[gridFilter.id]}
                    onChange={(e) => handleSelectChange(e, gridFilter)}
                  >
                    <option value="none" key="ssdsds">
                      Select
                    </option>
                    {gridFilter.options?.map(
                      ({ id: optionID, label: optionLabel }) => (
                        <option
                          key={nanoid()}
                          value={optionID}
                          className={
                            stylesMap[`f_${gridFilter.id}_${optionLabel}`]
                          }
                        >
                          {optionLabel}
                        </option>
                      )
                    )}
                  </select>
                </li>
              ) : (
                <li
                  key={gridFilter.id}
                  className={stylesMap[`f_${gridFilter.id}`]}
                >
                  <label>{gridFilter.label}</label>
                  <DatePicker
                    selected={filterOptions[gridFilter.id].start}
                    onChange={(dates) => handleDateChange(dates, gridFilter)}
                    startDate={filterOptions[gridFilter.id].start}
                    endDate={filterOptions[gridFilter.id].end}
                    maxDate={new Date()}
                    placeholderText="Select date range"
                    onCalendarClose={() => handleDateChange(null, gridFilter)}
                    selectsRange
                  />
                </li>
              )
            )}
          </ul>
        </div>
      )}
    </>
  );
};

export default DataGridTopControls;
