import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';

import { getPlantData } from '../../slices/plantDetail';

import { hideOverlay, showOverlay } from '../../slices/Overlay';
import { PLANT_PREVIEW_TABS } from '../../utils/constants';
import NotFound from '../NotFound';
import TabPaneGrid from '../TabPaneGrid';
import { Modal } from 'react-bootstrap';
import { Link } from 'react-router-dom';

interface PlantPreviewProps {
  plantId: number;
  plantExtractionId: number;
  selectedRowDetails: object;
  showPlantDetail: boolean;
  handleCancel: VoidFunction;
  functionality: number;
  functionalityName: string;
}

const PlantPreview = ({
  plantId,
  plantExtractionId,
  selectedRowDetails,
  showPlantDetail,
  handleCancel,
  functionality,
  functionalityName,
}: PlantPreviewProps) => {
  const dispatch = useAppDispatch();

  const { errorMsg, plantName, activeLeftMenu } = useAppSelector(
    (state) => state.plantDetail
  );

  useEffect(() => {
    (async () => {
      dispatch(showOverlay());
      await dispatch(
        getPlantData(plantId, () => {
          dispatch(hideOverlay());
        })
      );
      dispatch(hideOverlay());
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantId]);

  const renderTab = () => {
    return (
      <TabPaneGrid
        tabList={PLANT_PREVIEW_TABS}
        activeTab="plantDetail"
        dataID={plantId}
        plantExtractionId={plantExtractionId}
        readOnly={true}
        data={selectedRowDetails}
        functionality={functionality}
        functionalityName={functionalityName}
      />
    );
  };
  const handlePlantNameClick = () => {
    window.open(`/plants/${plantId}`, '_blank');
  };
  if (errorMsg && errorMsg === 'GEN0012') return <NotFound homeUrl="/plants" />;
  return (
    <Modal
      show={showPlantDetail}
      dialogClassName="confirmation-modal replacementTagging-modal plantPreview-Modal"
      onHide={handleCancel}
      animation={false}
    >
      <Modal.Header closeButton>
        <div className="row">
          <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
            <div className="top-breadcrumb-header">
              <ul className="breadcrumb-div">
                <li aria-hidden>
                  <Link to="#" onClick={handlePlantNameClick}>
                    {plantName}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Modal.Header>
      <Modal.Body>
        <section className="middle-wrapper">
          <div className="container-fluid">
            <div className="row">
              <div className="full-left-panel-tabs">
                <div className="fixed-right-panel">
                  <div className="tab-content" id="nav-tabContent">
                    <div
                      className={
                        activeLeftMenu === 'plant-details'
                          ? `tab-pane plantsTabs-inner fade active show`
                          : `tab-pane fade active show`
                      }
                      role="tabpanel"
                    >
                      {renderTab()}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Modal.Body>
    </Modal>
  );
};
export default PlantPreview;
