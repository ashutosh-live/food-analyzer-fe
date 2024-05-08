import { useEffect } from 'react';

import { useAppSelector, useAppDispatch } from '../../hooks';
import {getVectorGridData} from '../../slices/dashboard';
import DataGrid, { computeFilters } from '../DataGrid';

import { GRID_FILTER_TYPE, SORT_ORDER } from '../../utils/types';

import { VECTOR_GRID_SETTINGS } from '../../utils/dashboard';

const getGridFilterSelection = ({
  page = 1,
  sortKey = null,
  sortOrder = SORT_ORDER.NONE,
  searchString = '',
  selectedFilters = {},
  searchColumnList = computeFilters(
    VECTOR_GRID_SETTINGS.filterList
  ).searchColumnList,
}) => {
  const filters = {
    page,
    ...(VECTOR_GRID_SETTINGS.limit
      ? { limit: VECTOR_GRID_SETTINGS.limit }
      : {}),
    ...(sortKey ? { sortKey, sortOrder } : {}),
    ...(searchString !== ''
      ? {
          searchColumnList: searchColumnList.map(({ id }) => id),
          searchString,
        }
      : {}),
    ...Object.keys(selectedFilters).reduce((acc, filterKey) => {
      const { type: filterType, value: filterVal } = selectedFilters[filterKey];
      if (filterType === GRID_FILTER_TYPE.SELECT) {
        return filterVal ? { ...acc, [filterKey]: filterVal.value } : acc;
      }
      return filterVal.start && filterVal.end
        ? {
            ...acc,
            [filterKey]: `${filterVal.start}-${filterVal.end}`,
          }
        : acc;
    }, {}),
  };
  return filters;
};

const VectorDashboard = () => {
  const dispatch = useAppDispatch();
  const additivesGridFilterOptions = useAppSelector(
    (state) => state.dashboard.additivesFilterOptions
  );
  const vectorGridData = useAppSelector(
    (state) => state.dashboard.vectorGridData
  );
  const dataGridSelections =
    useAppSelector(
      (state) => state.dataGrid[VECTOR_GRID_SETTINGS.dataGridID]
    ) || {};  
  useEffect(() => {
    // Update the document title using the browser API
    dispatch(getVectorGridData(getGridFilterSelection(dataGridSelections)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const handleGridAttrChange = (val) => {
    dispatch(getVectorGridData(getGridFilterSelection(val)));
  };
  return (
    <>
      <section className="middle-wrapper">
        <div className="container-fluid">
          <div className="row">
            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
              <div className="main-title">
                <h1>Vector Dashboard</h1>
              </div>
            </div>
          </div>
          <DataGrid
            dataGridSettings={{
              ...VECTOR_GRID_SETTINGS,
            }}
            gridData={{
              ...vectorGridData,
              totalResultCount: vectorGridData.totalResultCount,
              page: vectorGridData.page - 1,
            }}
           onAttrChange={handleGridAttrChange}
          />
        </div>
      </section>
    </>
  );
};

export default VectorDashboard;
