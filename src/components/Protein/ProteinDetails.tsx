import { Modal } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import Overlay from '../Overlay';


interface ProteinDetailsProp {
  showGeneDetails: boolean;
  proteinId?: number;
  handleCancel?: VoidFunction;
}

const ProteinDetails = ({
  showGeneDetails,
  proteinId,
  handleCancel,
}: ProteinDetailsProp) => {
  const dispatch = useAppDispatch();
  const { geneDetails, fastaDetails } = useAppSelector((state) => state.gene);


  return (
    <>
      <Modal
        show={showGeneDetails}
        dialogClassName="confirmation-modal gene-Details-modal"
        onHide={handleCancel}
        animation={false}
      >
        <Modal.Header closeButton>
          <h3>Protein Id Details - {proteinId}</h3>
        </Modal.Header>
        <Modal.Body>
          <div className="replacementTagging-container">
            <ul className="replacementTagging-list">
              <li>
                <div className="mergeCol">
                  <label htmlFor="geneCommonName">Protein Common Name</label>
                  <span>{geneDetails?.geneCommonName || ''}</span>
                </div>
                <div className="mergeCol">
                  <label htmlFor="geneDesc">Protein Desc</label>
                  <span>{geneDetails?.geneDesc || ''}</span>
                </div>
                <div className="mergeCol">
                  <label htmlFor="geneScientificName">
                  Protein Scientific Name
                  </label>
                  <span>{geneDetails?.geneScientificName || ''}</span>
                </div>
              </li>
              <li>
                <div className="mergeCol">
                  <label htmlFor="geneSymbol">Protein Symbol</label>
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
                <label htmlFor="fasta">

                </label>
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

export default ProteinDetails;
