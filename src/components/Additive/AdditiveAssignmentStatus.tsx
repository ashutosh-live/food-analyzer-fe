import Select from 'react-select';
import { Button, Modal } from 'react-bootstrap';
import { WorkStatusData } from '../../utils/types';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { useEffect, useState } from 'react';
import Overlay from '../Overlay';
import { getAdditiveStages } from '../../slices/additive';
import { TASK_STATUS } from '../../utils/constants';
interface AdditiveAssignmentStatusProp {
  showAdditiveStatus: boolean;
  additiveId: number;
  additiveAssignmentId: number;
  handleCancel: VoidFunction;
  handleDoneModal: VoidFunction;
  setWorkStatusData: (status: WorkStatusData) => void;
  workStatusData: WorkStatusData;
}

const AdditiveAssignmentStatus = ({
  showAdditiveStatus,
  additiveAssignmentId,
  handleCancel,
  handleDoneModal,
  setWorkStatusData,
  workStatusData,
}: AdditiveAssignmentStatusProp) => {
  const stagesLookUp = useAppSelector((state) => state.additive.stagesLookUp);
  const [showComment, setShowComment] = useState(true);
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(getAdditiveStages());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveAssignmentId]);

  const handleSelectChange = (selectedOption: {
    value: number;
    label: string;
  }) => {
    setWorkStatusData({
      ...workStatusData,
      ['workStatus']: selectedOption.value,
    });
    selectedOption.value == TASK_STATUS.Quality_Review_Completed
      ? setShowComment(false)
      : setShowComment(true);
  };
  const onChange = (comment: string) => {
    setWorkStatusData({
      ...workStatusData,
      ['comment']: comment,
    });
  };
  return (
    <>
      <Modal
        show={showAdditiveStatus}
        dialogClassName="confirmation-modal replacementTagging-modal"
        onHide={handleCancel}
        animation={false}
      >
        <Modal.Header closeButton>
          <h3>Update Work Status</h3>
        </Modal.Header>
        <Modal.Body>
          <div className="replacementTagging-container">
            <ul className="replacementTagging-list">
              <li>
                <label htmlFor="workStatus">Work Status</label>
                <Select
                  name="workStatus"
                  options={stagesLookUp}
                  onChange={(selectedOption) =>
                    handleSelectChange(selectedOption)
                  }
                  value={
                    stagesLookUp &&
                    stagesLookUp.filter(
                      (obj) => obj.value === workStatusData.workStatus
                    )
                  }
                />
              </li>
              {showComment && (
                <li>
                  <label htmlFor="comment">Comments</label>
                  <strong>
                    <textarea
                      name="comment"
                      value={workStatusData.comment}
                      onChange={(e) => onChange(e.currentTarget.value)}
                      placeholder="Write your comment here"
                    />
                  </strong>
                </li>
              )}
            </ul>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button bsPrefix="btn btnSmall" variant="" onClick={handleCancel}>
            Cancel
          </Button>
          <Button
            bsPrefix="btn btnSmall active"
            variant=""
            onClick={handleDoneModal}
          >
            Done
          </Button>
        </Modal.Footer>
        <Overlay />
      </Modal>
    </>
  );
};

export default AdditiveAssignmentStatus;
