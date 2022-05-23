/* eslint-disable eslint-comments/disable-enable-pair */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable jsx-a11y/label-has-associated-control */
import { useState } from 'react';
import { Link } from 'react-router-dom';

import ImageLoader from '../ImageLoader';
import type { GridSettings, GridData, GridFilter } from '../../utils/types';
import { GRID_FILTER_TYPE } from '../../utils/types';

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

interface DataGridTopControlsProps {
  stylesMap: GridSettings['stylesMap'];
  filterList: GridSettings['filterList'];
  totalRowCount: number;
  filterOptionsMap: GridData['filterOptionsMap'];
  currentRowCount: number;
  page: number;
  limit: number;
  onAttrChange?: (val: any) => void;
  onExport?: (data: any) => void;
}

const DataGridTopControls = ({
  totalRowCount,
  currentRowCount,
  filterList,
  filterOptionsMap,
  page,
  limit,
  stylesMap,
  onAttrChange,
  onExport,
}: DataGridTopControlsProps) => {
  const [isFilterActive, setFilterActive] = useState(true);
  const [searchString, setSearchString] = useState('');

  const handleToggleFilter = () => {
    setFilterActive(!isFilterActive);
  };

  const { searchColumnList, filterColumnList } = computeFilters(
    filterList,
    filterOptionsMap
  );

  const handleSelectChange = (
    e: React.ChangeEvent<HTMLSelectElement>,
    filter: GridFilter
  ) => {
    onAttrChange({
      filterValue: e.currentTarget.value,
      filterList: [filter],
    });
  };

  const handleSearch = () => {
    onAttrChange({
      filterValue: searchString,
      filterList: searchColumnList,
    });
    setSearchString('');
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
              <button onClick={handleSearch}>
                <ImageLoader
                  className="imgFirst img-fluid"
                  name="search-icon.svg"
                />
              </button>
            </div>
          )}
          {filterColumnList.length > 0 && (
            <div className="filterBtn">
              <button onClick={handleToggleFilter}>
                <span>
                  <ImageLoader className="imgFirst" name="Filter.svg" />
                  <ImageLoader className="imghover" name="Filter-green.svg" />
                </span>
                <label>Filters</label>
              </button>
            </div>
          )}
          <div className="totalResults">
            <span>{totalRowCount} Results</span>
          </div>
        </div>
        <div className="results-right-side">
          <ul className="rightOption">
            {onExport && (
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
            )}
            <li>
              <Link to="">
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
              <Link to="">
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
          </ul>
        </div>
      </div>
      {isFilterActive && (
        <div className="filter-listing">
          <ul className="filterType">
            {filterColumnList.map((gridFilter: GridFilter) =>
              gridFilter.type === GRID_FILTER_TYPE.SELECT ? (
                <li
                  className={stylesMap[`f_${gridFilter.id}`]}
                  key={gridFilter.id}
                >
                  <label>{gridFilter.label}</label>
                  <select onChange={(e) => handleSelectChange(e, gridFilter)}>
                    <option value="none">Select</option>
                    {gridFilter.options?.map(
                      ({ id: optionID, label: optionLabel }) => (
                        <option
                          key={optionID}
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
                  className={`bigCol ${stylesMap[`f_${gridFilter.id}`] || ''}`}
                >
                  <label>{gridFilter.label}</label>
                  <input type="text" name="" placeholder="From date" />
                  <input type="text" name="" placeholder="To date" />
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
