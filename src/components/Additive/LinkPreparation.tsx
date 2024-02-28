import { useEffect, useState } from 'react';
import ImageLoader from '../ImageLoader';
import { useAppDispatch, useAppSelector } from '../../hooks';

import DataGrid, { computeFilters } from '../DataGrid';
import ConfirmModal from '../ConfirmModal';
import {
  getFilters,
  getGridData,
  getLinkPrepartionDetails,
  savePreparationLink,
  unlinkAdditivePreparation,
} from '../../slices/linkPreparation';
import { ADDITIVE_MSG } from '../../utils/messages';
import {
  GRID_FILTER_TYPE,
  LinkedPreparation,
  SORT_ORDER,
} from '../../utils/types';
import { EXTRACTIONS_GRID_SETTINGS } from '../../utils/linkPreparations';
import { Link } from 'react-router-dom';
import { hideOverlay, showOverlay } from '../../slices/Overlay';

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
interface LinkPreparationProp {
  dataID: number;
}

const LinkPreparation = ({ dataID }: LinkPreparationProp) => {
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
  const linkPreparationId = useAppSelector(
    (state) => state.additiveDetail.linkPreparationId
  );
  const linkedPreparation = useAppSelector(
    (state) => state.linkPreparation.linkedPreparation
  );
  const [isShowConfirmModel, setShowConfirmModel] = useState(false);
  const [selectedPlant, setSelectedPlant] = useState<LinkedPreparation>({
    preparationId: 0,
    plantName: '',
    plantPart: '',
    plantSubPart: '',
    plantForm: '',
    preparation: '',
  });
  useEffect(() => {
    (async () => {
      dispatch(showOverlay());
      if (linkPreparationId) {
        await dispatch(getLinkPrepartionDetails(linkPreparationId));
      } else {
        await dispatch(getGridData(getGridFilterSelection(dataGridSelections)));
        await dispatch(getFilters());
      }
      await dispatch(hideOverlay());
    })();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const handleGridAttrChange = (val) => {
    dispatch(getGridData(getGridFilterSelection(val)));
  };
  const handlePlantView = (rowItem: { id: number | string; data: object }) => {
    //alert(rowItem.data.plantName.value);
    window.open(`/plants/${rowItem.data.plantName.value}`, '_blank');
  };
  const handleRowClick = (rowItem: { id: number | string; data: object }) => {
    setShowConfirmModel(true);
    setSelectedPlant({
      ...selectedPlant,
      preparationId: +rowItem.id,
      plantName: rowItem.data.plantName.label,
      plantPart: rowItem.data.plantPart.label,
      plantSubPart: rowItem.data.plantSubPart.label,
      plantForm: rowItem.data.plantForm.label,
      preparation: rowItem.data.preparation.label,
      plantId: rowItem.data.plantName.value,
      plantImage: rowItem.data.plantImage.label,
    });
  };
  const handleConfirmModal = () => {
    setShowConfirmModel(false);
    selectedPlant && dispatch(savePreparationLink(+dataID, selectedPlant));
  };
  const handleCancelModal = () => {
    setShowConfirmModel(false);
  };
  const handleUnlink = () => {
    setShowConfirmModel(false);
    dispatch(unlinkAdditivePreparation(+dataID, linkPreparationId));
  };
  console.log(linkedPreparation);
  return (
    <section className="middle-wrapper pad0">
      <div className="container-fluid1">
        <div className="row">
          <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
            <div className="main-title">
              <h1>
                {!linkPreparationId ? 'Preparations' : 'Preparation Details'}
              </h1>
            </div>
          </div>
        </div>
        {!linkPreparationId ? (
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
            onAttrChange={handleGridAttrChange}
            onIconView={handlePlantView}
            onIconLink={handleRowClick}
            selectionType="radio"
          />
        ) : (
          <div className="productInfoDiv">
            <div className="smallBox-inner">
              <div className="product-Image">
                {linkedPreparation.plantImage != '' ? (
                  <img
                    src={`${process.env.IMAGE_PATH}${linkedPreparation.plantId}/${linkedPreparation.plantImage}`}
                    alt={linkedPreparation.plantName}
                  />
                ) : (
                  <ImageLoader name="image-not-available.jpg" />
                )}
              </div>
              <div className="product-desc">
                <h6>
                  {linkedPreparation.plantName}
                  <Link
                    to="#"
                    className="unlinkSet"
                    onClick={() => handleUnlink()}
                  >
                    Unlink
                  </Link>
                </h6>
                <span>
                  <strong>Part of Plant: </strong>
                  {linkedPreparation.plantPart}
                </span>
                <span>
                  <strong>Sub part: </strong>
                  {linkedPreparation.plantSubPart}
                </span>
                <span>
                  <strong>Form: </strong>
                  {linkedPreparation.plantForm}
                </span>
                <span>
                  <strong>Preparation: </strong>
                  {linkedPreparation.preparation}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
      {isShowConfirmModel && (
        <ConfirmModal
          isShowModal={true}
          handleCancel={handleCancelModal}
          handleConfirm={handleConfirmModal}
          message={ADDITIVE_MSG.LINK_PREPARTION}
        />
      )}
    </section>
  );
};
export default LinkPreparation;
