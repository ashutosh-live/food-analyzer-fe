import { Modal } from 'react-bootstrap';
import Overlay from '../Overlay';
import { GridCell } from '../../utils/types';
import { useEffect, useState } from 'react';

interface MicrobialStrainDetailsProp {
  showDetails: boolean;
  microbialStrainId: number;
  microbialStrainDataObj: Record<string, GridCell>;
  handleCancel?: VoidFunction;
}
const getEditFuncFormData = (
  vectorFuncRow: Record<string, GridCell> | undefined = {}
) =>
  Object.keys(vectorFuncRow).reduce(
    (acc, rowCellKey) => ({
      ...acc,
      [rowCellKey]:
        vectorFuncRow[rowCellKey].value || vectorFuncRow[rowCellKey].label,
    }),
    {}
  );

const MicrobialStrainDetails = ({
  showDetails,
  microbialStrainId,
  microbialStrainDataObj,
  handleCancel,
}: MicrobialStrainDetailsProp) => {
  const [microbialStrainData, setMicrobialStrainData] = useState(
    getEditFuncFormData()
  );
  useEffect(() => {
    microbialStrainId && setMicrobialStrainData(getEditFuncFormData(microbialStrainDataObj));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [microbialStrainId]);
  return (
    <>
      <Modal
        show={showDetails}
        dialogClassName="confirmation-modal gene-Details-modal"
        onHide={handleCancel}
        animation={false}
      >
        <Modal.Header closeButton>
          <h3>Microbial Strain #{microbialStrainId} Details</h3>
        </Modal.Header>
        <Modal.Body>
          <div className="replacementTagging-container">
            <ul className="replacementTagging-list">
              <li>
                <div className="mergeCol">
                  <label htmlFor="title">Name</label>
                  <span>{microbialStrainData?.title || ''}</span>
                </div>
                <div className="mergeCol">
                  <label htmlFor="diseases">Product Format</label>
                  <span>{microbialStrainData?.diseases || ''}</span>
                </div>
                <div className="mergeCol">
                  <label htmlFor="deposited">Deposited</label>
                  <span>{microbialStrainData?.deposited || ''}</span>
                </div>
              </li>
              <li>
                <div className="mergeCol">
                  <label htmlFor="typeStrain">Type Strain</label>
                  <span>{microbialStrainData?.typeStrain || ''}</span>
                </div>
                <div className="mergeCol">
                  <label htmlFor="applications">Applications</label>
                  <span>{microbialStrainData?.applications || ''}</span>
                </div>
                <div className="mergeCol">
                  <label htmlFor="url">URL</label>
                  <span>{microbialStrainData?.url || ''}</span>
                </div>
              </li>
              <li>
                <div className="mergeCol">
                  <label htmlFor="tissue">Tissue</label>
                  <span>{microbialStrainData?.tissue || ''}</span>
                </div>
                <div className="mergeCol">
                  <label htmlFor="cellType">Cell Type</label>
                  <span>{microbialStrainData?.cellType || ''}</span>
                </div>
                <div className="mergeCol">
                  <label htmlFor="classification">Classification</label>
                  <span>{microbialStrainData?.classification || ''}</span>
                </div>
              </li>
              <li>
                <div className="mergeCol">
                  <label htmlFor="strainDesignation">StrainDesignation</label>
                  <span>{microbialStrainData?.strainDesignation || ''}</span>
                </div>
                <div className="mergeCol">
                  <label htmlFor="organism">Organism</label>
                  <span>{microbialStrainData?.organism || ''}</span>
                </div>
                <div className="mergeCol">
                  <label htmlFor="description">Description</label>
                  <span>{microbialStrainData?.description || ''}</span>
                </div>
              </li>
            </ul>
          </div>
        </Modal.Body>
        <Overlay />
      </Modal>
    </>
  );
};

export default MicrobialStrainDetails;
