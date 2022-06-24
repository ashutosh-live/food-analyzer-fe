import { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import ImageLoader from './ImageLoader';

const ConfirmModal = ({ isShowModal = false, handleCancel , handleConfirm }) => {
  const [show, setShow] = useState(true);
  console.log(show);
  return (
    <>
      <Modal
        show={isShowModal}
        dialogClassName="confirmation-modal"
        onHide={handleCancel}
        animation={false}
      >
        <Modal.Header closeButton></Modal.Header>
        <Modal.Body>
          <div className="modal-messages">
            <label>
              <ImageLoader name="alert-icon.png" />
            </label>
            <span>Are you sure you want to cancel?</span>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={handleCancel}>No</Button>
          <Button variant="secondary" onClick={handleConfirm}>
            Yes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ConfirmModal;
