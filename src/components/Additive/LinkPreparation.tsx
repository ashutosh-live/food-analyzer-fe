import { useEffect, useRef, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { useAppDispatch, useAppSelector } from '../../hooks';
import Overlay from '../Overlay';
import DataGrid, { computeFilters } from '../DataGrid';
import ConfirmModal from '../ConfirmModal';
import { getFilters, getGridData } from '../../slices/linkPreparation';
import { PLANT_MSG } from '../../utils/messages';
import { GRID_FILTER_TYPE, SORT_ORDER } from '../../utils/types';
import { EXTRACTIONS_GRID_SETTINGS } from '../../utils/linkPreparations';
import { Link } from 'react-router-dom';

const getGridFilterSelection = ({
  page = 1,
  sortKey = null,
  sortOrder = SORT_ORDER.NONE,
  searchString = '',
  selectedFilters = {},
  searchColumnList = computeFilters(EXTRACTIONS_GRID_SETTINGS.filterList)
    .searchColumnList,
}) => {
  const filters = {
    page,
    ...(EXTRACTIONS_GRID_SETTINGS.limit
      ? { limit: EXTRACTIONS_GRID_SETTINGS.limit }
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
interface PlantExtractProp {
  plantId: number;
  data?: object;
}

const LinkPreparation = ({ data }: PlantExtractProp) => {
  const dispatch = useAppDispatch();
  const dataGridSelections =
    useAppSelector(
      (state) => state.dataGrid[EXTRACTIONS_GRID_SETTINGS.dataGridID]
    ) || {};
  const preparationsGridData = useAppSelector(
    (state) => state.linkPreparation.preparationsGridData
  );
  const preparationsFilterOptions = useAppSelector(
    (state) => state.linkPreparation.preparationsFilterOptions
  );
  //const [isShowConfirmModel, setShowConfirmModel] = useState(false);
  const [showPreparations, setShowPreparations] = useState(false);
  useEffect(() => {
    dispatch(getGridData(getGridFilterSelection(dataGridSelections)));
    dispatch(getFilters());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className="row">
        <div className="plantsParts-container">
          <div className="add-functionalities">
            <div className="small-title">
              <h2>
                <Link to="#" onClick={() => setShowPreparations(true)}>
                  Link To Preparation
                </Link>
              </h2>
            </div>
          </div>
        </div>
      </div>
      <Modal
        show={showPreparations}
        dialogClassName="confirmation-modal replacementTagging-modal"
        onHide={() => {
          setShowPreparations(false);
        }}
        animation={false}
      >
        <Modal.Header closeButton></Modal.Header>
        <Modal.Body>
          <section className="middle-wrapper">
            <div className="container-fluid">
              <div className="row">
                <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
                  <div className="main-title">
                    <h1>Plants Preparations</h1>
                  </div>
                </div>
              </div>
              <DataGrid
                dataGridSettings={{
                  ...EXTRACTIONS_GRID_SETTINGS,
                  limit: preparationsGridData.totalResultCount,
                  showResult: true,
                }}
                gridData={{
                  ...preparationsGridData,
                  totalResultCount: preparationsGridData.totalResultCount,
                }}
                filterOptionsMap={preparationsFilterOptions}
              />
            </div>
          </section>
          {/* {isShowConfirmModel && (
            <ConfirmModal
              isShowModal={true}
              handleCancel={handleCancelModal}
              handleConfirm={handleConfirmModal}
              message={PLANT_MSG.LEAVE_UNSAVED}
            />
          )} */}
        </Modal.Body>
        <Overlay />
      </Modal>
    </>
  );
};
export default LinkPreparation;
