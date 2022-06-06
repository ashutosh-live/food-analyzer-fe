/* eslint-disable eslint-comments/disable-enable-pair */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable jsx-a11y/label-has-associated-control */
import { Link } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import Select from 'react-select';
import getTime from 'date-fns/getTime';

import ImageLoader from '../ImageLoader';
import type { GridSettings, GridFilter } from '../../utils/types';
import { GRID_FILTER_TYPE } from '../../utils/types';

interface DataGridTopControlsProps {
  stylesMap: GridSettings['stylesMap'];
  totalResultCount: number;
  page: number;
  limit: number;
  showResult: boolean;
  showFilters: boolean;
  searchString: string;
  searchColumnList: GridFilter[];
  filterColumnList: GridFilter[];
  // onExport?: (data: any) => void;
}

const areFiltersSelected = (selectedFilters) =>
  !!Object.keys(selectedFilters).find((filterKey) => {
    const { type, value } = selectedFilters[filterKey] || {};
    if (type === GRID_FILTER_TYPE.SELECT && value) return true;

    if (type === GRID_FILTER_TYPE.DATE && value?.start && value?.end)
      return true;

    return false;
  });

const DataGridTopControls = ({
  stylesMap,
  totalResultCount,
  page,
  limit,
  showResult,
  showFilters,
  searchString,
  searchColumnList,
  selectedFilters,
  // onExport,
  clearAllFilters,
  filterColumnList,
  toggleFilters,
  handleSearch,
  handleAttrChange,
  handlePageChange,
}: DataGridTopControlsProps) => {
  const handleSelectChange = (option, filter: GridFilter) => {
    handleAttrChange(filter.type, filter.id, option);
  };

  const handleDateChange = (dates, filter) => {
    const { start, end } = selectedFilters[filter.id]?.value || {};
    if (dates || !start || !end) {
      const [updatedStart, updatedEnd] = dates || [null, null];
      handleAttrChange(filter.type, filter.id, {
        start: updatedStart ? getTime(updatedStart) : updatedStart,
        end: updatedEnd ? getTime(updatedEnd) : updatedEnd,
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
                onChange={(e) => handleSearch(e.currentTarget.value)}
              />
              {searchString && (
                <button
                  onClick={() => handleSearch('')}
                  // style={{ marginRight: 35 }}
                >
                  <ImageLoader
                    className="imgFirst img-fluid"
                    name="close-icon.png"
                  />
                </button>
              )}

              {/* <button onClick={() => handleAttrChange(GRID_FILTER_TYPE.SEARCH)}>
                <ImageLoader
                  className="imgFirst img-fluid"
                  name="search-icon.svg"
                />
              </button> */}
            </div>
          )}
          {filterColumnList.length > 0 && (
            <div className="filterBtn">
              <button
                className={showFilters ? 'active' : ''}
                onClick={toggleFilters}
              >
                <span>
                  <ImageLoader className="imgFirst" name="Filter.svg" />
                  <ImageLoader className="imghover" name="Filter-green.svg" />
                </span>
                <label>Filters</label>
                {areFiltersSelected(selectedFilters) && (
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
          {showResult && totalResultCount > -1 && (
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
                  className={page <= 1 ? 'disable' : ''}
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
                <span>{`${(page - 1) * limit + 1}-${
                  page * limit > totalResultCount
                    ? totalResultCount
                    : page * limit
                } results`}</span>
                <Link
                  to=""
                  className={
                    page <= Math.floor((totalResultCount - 1) / limit)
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
      {showFilters && (
        <div className="filter-listing">
          <ul className="filterType">
            {filterColumnList.map((gridFilter: GridFilter) =>
              gridFilter.type === GRID_FILTER_TYPE.SELECT ? (
                <li
                  className={stylesMap[`f_${gridFilter.id}`]}
                  key={gridFilter.id}
                >
                  <label>{gridFilter.label}</label>
                  <Select
                    options={gridFilter.options}
                    onChange={(selectedOption) =>
                      handleSelectChange(selectedOption, gridFilter)
                    }
                    value={selectedFilters[gridFilter.id]?.value || null}
                    isClearable
                    isSearchable={false}
                  />
                </li>
              ) : (
                <li
                  key={gridFilter.id}
                  className={stylesMap[`f_${gridFilter.id}`]}
                >
                  <label>{gridFilter.label}</label>
                  <DatePicker
                    selected={selectedFilters[gridFilter.id]?.value?.start}
                    onChange={(dates) => handleDateChange(dates, gridFilter)}
                    startDate={selectedFilters[gridFilter.id]?.value?.start}
                    endDate={selectedFilters[gridFilter.id]?.value?.end}
                    maxDate={new Date()}
                    placeholderText="Select date range"
                    onCalendarClose={() => handleDateChange(null, gridFilter)}
                    selectsRange
                    isClearable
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
