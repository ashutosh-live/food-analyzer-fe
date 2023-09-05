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
        dialogClassName="confirmation-modal gene-Details-modal"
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
                  <span>{geneDetails?.geneCommonName || ''}</span>
                </div>
                <div className="mergeCol">
                  <label htmlFor="geneDesc">Gene Desc</label>
                  <span>{geneDetails?.geneDesc || ''}</span>
                </div>
                <div className="mergeCol">
                  <label htmlFor="geneScientificName">
                    Gene Scientific Name
                  </label>
                  <span>{geneDetails?.geneScientificName || ''}</span>
                </div>
              </li>
              <li>                
                <div className="mergeCol">
                  <label htmlFor="geneSymbol">Gene Symbol</label>
                  <span>{geneDetails?.geneSymbol || ''}</span>
                </div>
                 <div className="mergeCol">
                  <label htmlFor="fasta_length">Nucleotide Id</label>
                  <span>{geneDetails?.nucleotide_id || ''}</span>
                </div>
                <div className="mergeCol">
                  <label htmlFor="nucleotide_desc">Nucleotide Desc</label>
                  <span>{fastaDetails?.nucleotide_desc || ''}</span>
                </div>
              </li>              
              <li>
                <label htmlFor="fasta_length">Fasta Length</label>
                <span>{fastaDetails?.fasta_length || ''}</span>
              </li>
              <li>
                <label htmlFor="fasta">Fasta</label>
                <span>{fastaDetails?.fasta || ''}</span>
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
