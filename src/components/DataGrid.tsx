/* eslint-disable eslint-comments/disable-enable-pair */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable jsx-a11y/label-has-associated-control */
import { FC, useState } from 'react';
import { Link } from 'react-router-dom';

import SearchIcon from '../assets/search-icon.svg';
import Filter from '../assets/Filter.svg';
import FilterGreen from '../assets/Filter-green.svg';
import UploadSVG from '../assets/upload.svg';
import UploadGreenSVG from '../assets/upload-green.svg';
import LeftArrowDeActivateSVG from '../assets/left-arrow-deactive.svg';
import LeftArrowActivateSVG from '../assets/left-arrow-active.svg';
import RightArrowDeActivateSVG from '../assets/right-arrow-deactive.svg';
import RightArrowActivateSVG from '../assets/right-arrow-active.svg';

import type {
  GridSettings,
  GridData,
  GridHeader,
  GridFilter,
} from '../utils/types';
import { GRID_FILTER_TYPE } from '../utils/types';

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
      if (filterOptionsMap[filter.id]?.values?.length > 0) {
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

interface DataGridBaseProps {
  stylesMap: GridSettings['stylesMap'];
  headerMap: GridSettings['gridHeaderMap'];
  filterList: GridSettings['filterList'];
  headerList: GridData['headerKeyList'];
  totalRows: GridData['totalRows'];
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
  totalRows,
  rowList = [],
  filterList = [],
  filterOptionsMap = {},
  page = 0,
  limit = 50,
  stylesMap = {},
  onAttrChange,
  onRowsSelect,
  onRowEdit,
  onRowClick,
  onExport,
  dateFormat = 'MM-DD-YYYY',
  customColumns = {},
}: DataGridProps) => {
  const [isFilterActive, setFilterActive] = useState(true);
  const handleToggleFilter = () => {
    setFilterActive(!isFilterActive);
  };

  const { searchColumnList, filterColumnList } = computeFilters(
    filterList,
    filterOptionsMap
  );

  return (
    <>
      <div className="filterContainer">
        <div className="filterSection">
          {searchColumnList.length > 0 && (
            <div className="main-search">
              <input
                type="text"
                placeholder={`Search ${searchColumnList
                  .map((searchColumn: GridFilter) => searchColumn.label)
                  .join(', ')}`}
              />
              <button>
                <img
                  className="imgFirst img-fluid"
                  src={SearchIcon}
                  alt=""
                  title=""
                />
              </button>
            </div>
          )}
          {filterColumnList.length > 0 && (
            <div className="filterBtn">
              <button onClick={handleToggleFilter}>
                <span>
                  <img className="imgFirst" src={Filter} alt="" title="" />
                  <img className="imghover" src={FilterGreen} alt="" title="" />
                </span>
                <label>Filters</label>
              </button>
            </div>
          )}
          <div className="totalResults">
            <span>{totalRows} Results</span>
          </div>
        </div>
        <div className="results-right-side">
          <ul className="rightOption">
            <li>
              <Link className="downloadIcon" to="javascript:void(0);">
                <span>
                  <img
                    className="imgFirst img-fluid"
                    src={UploadSVG}
                    alt=""
                    title=""
                  />
                  <img
                    className="imghover img-fluid"
                    src={UploadGreenSVG}
                    alt=""
                    title=""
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
                                    <div className="dropText">Choose File</div>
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
            <li>
              <Link to="" className="">
                <span>
                  <img
                    className="imgFirst img-fluid"
                    src={LeftArrowDeActivateSVG}
                    alt=""
                    title=""
                  />
                  <img
                    className="imghover img-fluid"
                    src={LeftArrowActivateSVG}
                    alt=""
                    title=""
                  />
                </span>
              </Link>
              <span>{`${page * limit + 1}-${
                page * limit + rowList.length
              } results`}</span>
              <Link to="" className="">
                <span>
                  <img
                    className="imgFirst img-fluid"
                    src={RightArrowDeActivateSVG}
                    alt=""
                    title=""
                  />
                  <img
                    className="imghover img-fluid"
                    src={RightArrowActivateSVG}
                    alt=""
                    title=""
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
            {filterColumnList.map(({ id, type, label, values }: GridFilter) =>
              type === GRID_FILTER_TYPE.SELECT ? (
                <li key={id}>
                  <label>{label}</label>
                  <select>
                    <option>Select</option>
                    {values?.map(({ id: optionID, label: optionLabel }) => (
                      <option key={optionID}>{optionLabel}</option>
                    ))}
                  </select>
                </li>
              ) : (
                <li className="bigCol">
                  <label>Due date:</label>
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

export default DataGrid;
