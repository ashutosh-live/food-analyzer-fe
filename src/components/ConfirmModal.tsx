import { Button, Modal } from 'react-bootstrap';
import ImageLoader from './ImageLoader';

interface Props {
  isShowModal: boolean;
  handleCancel: VoidFunction;
  handleConfirm: VoidFunction;
  message?: string;
}

const ConfirmModal = ({
  isShowModal = false,
  handleCancel,
  handleConfirm,
  message = `Are you sure you want to cancel ?`,
}: Props) => {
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
            <label htmlFor="alert-icon">
              <ImageLoader name="alert-icon.png" />
            </label>
            <span>{message}</span>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button bsPrefix="btn btnSmall" variant="" onClick={handleCancel}>
            No
          </Button>
          <Button
            bsPrefix="btn btnSmall active"
            variant=""
            onClick={handleConfirm}
          >
            Yes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ConfirmModal;
