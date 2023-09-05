import { Modal } from 'react-bootstrap';
import { useAppDispatch, useAppSelector } from '../../hooks';
import Overlay from '../Overlay';
import { useEffect } from 'react';
import { getGeneIdDetails, getfastaDetails } from '../../slices/protein';
import { hideOverlay, showOverlay } from '../../slices/Overlay';
interface GeneDetailsProp {
  showGeneDetails: boolean;
  geneId?: number;
  handleCancel?: VoidFunction;
}

const GeneDetails = ({
  showGeneDetails,
  geneId,
  handleCancel,
}: GeneDetailsProp) => {
  const dispatch = useAppDispatch();
  const { geneDetails, fastaDetails } = useAppSelector(
    (state) => state.protein
  );

  useEffect(() => {
    (async () => {
      dispatch(showOverlay());
      geneId && (await dispatch(getGeneIdDetails(geneId)));
      geneDetails &&
        geneDetails?.nucleotide_id &&
        (await dispatch(getfastaDetails(geneDetails.nucleotide_id)));
      await dispatch(hideOverlay());
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geneId]);

  return (
    <>
      <Modal
        show={showGeneDetails}
        dialogClassName="confirmation-modal replacementTagging-modal"
        onHide={handleCancel}
        animation={false}
      >
        <Modal.Header closeButton>
          <h3>Gene Id Details - {geneId}</h3>
        </Modal.Header>
        <Modal.Body>
          <div className="replacementTagging-container">
            <ul className="replacementTagging-list">
              <li>
                <div className="mergeCol">
                  <label htmlFor="geneCommonName">Gene Common Name</label>
                  <input
                    type="text"
                    name="geneCommonName"
                    value={geneDetails?.geneCommonName || ''}
                    readOnly
                  />
                </div>
                <div className="mergeCol">
                  <label htmlFor="geneDesc">Gene Desc</label>
                  <input
                    type="text"
                    name="geneDesc"
                    value={geneDetails?.geneDesc || ''}
                    readOnly
                  />
                </div>
              </li>
              <li>
                <div className="mergeCol">
                  <label htmlFor="geneScientificName">
                    Gene Scientific Name
                  </label>
                  <input
                    type="text"
                    name="geneScientificName"
                    value={geneDetails?.geneScientificName || ''}
                    readOnly
                  />
                </div>
                <div className="mergeCol">
                  <label htmlFor="geneSymbol">Gene Symbol</label>
                  <input
                    type="text"
                    name="geneSymbol"
                    value={geneDetails?.geneSymbol || ''}
                    readOnly
                  />
                </div>
              </li>
              <li>
                <div className="mergeCol">
                  <label htmlFor="fasta_length">Nucleotide Id</label>
                  <input
                    type="text"
                    name="fasta_length"
                    value={geneDetails?.nucleotide_id || ''}
                    readOnly
                  />
                </div>
                <div className="mergeCol">
                  <label htmlFor="nucleotide_desc">Nucleotide Desc</label>
                  <input
                    type="text"
                    name="nucleotide_desc"
                    value={fastaDetails?.nucleotide_desc || ''}
                    readOnly
                  />
                </div>
              </li>
              <li>
                <label htmlFor="fasta_length">Fasta Length</label>
                <input
                  type="text"
                  name="fasta_length"
                  value={fastaDetails?.fasta_length || ''}
                  readOnly
                />
              </li>
              <li>
                <label htmlFor="fasta">Fasta</label>
                <textarea
                  name="fasta"
                  value={fastaDetails?.fasta || ''}
                  readOnly
                />
              </li>
            </ul>
          </div>
        </Modal.Body>
        <Overlay />
      </Modal>
    </>
  );
};

export default GeneDetails;
