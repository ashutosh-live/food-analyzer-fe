import { Modal } from 'react-bootstrap';
import Overlay from '../Overlay';
import { GridCell } from '../../utils/types';
import { useEffect, useState } from 'react';

interface VectorDetailsProp {
  showVectorDetails: boolean;
  vectorId: number;
  vectorDataObj: Record<string, GridCell>;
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

const VectorDetails = ({
  showVectorDetails,
  vectorId,
  vectorDataObj,
  handleCancel,
}: VectorDetailsProp) => {
  const [vectorData, setVectorData] = useState(getEditFuncFormData());
  useEffect(() => {
    vectorId && setVectorData(getEditFuncFormData(vectorDataObj));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vectorId]);
  return (
    <>
      <Modal
        show={showVectorDetails}
        dialogClassName="confirmation-modal gene-Details-modal"
        onHide={handleCancel}
        animation={false}
      >
        <Modal.Header closeButton>
          <h3>Vector #{vectorId} Details</h3>
        </Modal.Header>
        <Modal.Body>
          <div className="replacementTagging-container">
            <ul className="replacementTagging-list">
              <li>
                <div className="mergeCol">
                  <label htmlFor="name">Name</label>
                  <span>{vectorData?.name || ''}</span>
                </div>
                <div className="mergeCol">
                  <label htmlFor="vendor">Vendor</label>
                  <span>{vectorData?.vendor || ''}</span>
                </div>
                <div className="mergeCol">
                  <label htmlFor="plasmidType">Plasmid Type</label>
                  <span>{vectorData?.plasmidType || ''}</span>
                </div>
              </li>
              <li>
                <div className="mergeCol">
                  <label htmlFor="cloningMethod">Cloning Method</label>
                  <span>{vectorData?.cloningMethod || ''}</span>
                </div>
                <div className="mergeCol">
                  <label htmlFor="size">Size</label>
                  <span>{vectorData?.size || ''}</span>
                </div>
                <div className="mergeCol">
                  <label htmlFor="genBank">Gen Bank</label>
                  <span>{vectorData?.genBank || ''}</span>
                </div>
              </li>
              <li>
                <div className="mergeCol">
                  <label htmlFor="stable">Stable</label>
                  <span>{vectorData?.stable || ''}</span>
                </div>
                <div className="mergeCol">
                  <label htmlFor="constitutive">Constitutive</label>
                  <span>{vectorData?.constitutive || ''}</span>
                </div>
                <div className="mergeCol">
                  <label htmlFor="viral">Viral</label>
                  <span>{vectorData?.viral || ''}</span>
                </div>
              </li>
              <li>
                <div className="mergeCol">
                  <label htmlFor="url">URL</label>
                  <span>{vectorData?.url || ''}</span>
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

export default VectorDetails;
