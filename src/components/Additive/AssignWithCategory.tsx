import { useState } from 'react';
import { Link } from 'react-router-dom';

import { AdditiveTaskFormData, LookUp } from '../../utils/types';

import ImageLoader from '../ImageLoader';
import { TASK_EDIT_PERMISSION } from '../../utils/constants';
import { useAppSelector } from '../../hooks';

const getDefaultLookUpObject = () => ({
  value: '',
  label: '',
});

const validateFormData = ({
  assignedTo,
  foodCategory,
  workStatus,
}: AdditiveTaskFormData) => {
  if (assignedTo.value && foodCategory.value && workStatus.value) return true;

  return false;
};

interface AssignWithCategoryProp {
  selectedRowList: [];
  stagesLookUp: LookUp[];
  assignedToLookUp: LookUp[];
  handleRecordSave: VoidFunction;
  authRoles: string[];
  handleRecordCancel: VoidFunction;
}

const AssignWithCategory = ({
  selectedRowList,
  stagesLookUp,
  assignedToLookUp,
  handleRecordSave,
  handleRecordCancel,
  authRoles,
}: AssignWithCategoryProp) => {
  const { foodCategoryLookUp } = useAppSelector(
    (state) => state.additiveDetail
  );
  const [formData, setFormData] = useState<AdditiveTaskFormData>({
    foodCategory: getDefaultLookUpObject(),
    workStatus: getDefaultLookUpObject(),
    assignedTo: getDefaultLookUpObject(),
    selectedRows: [],
    comment: '',
  });

  const [showSaveButton, setShowSaveButton] = useState(false);

  const onChange = (name: string, value: LookUp) => {
    const updatedFormData = {
      ...formData,
      [name]: value,
    };
    setFormData(updatedFormData);
    setShowSaveButton(validateFormData(updatedFormData));
  };

  const onClick = (name: string, value: string | LookUp | Date | null) => {
    const updatedFormData = {
      ...formData,
      [name]: value,
    };
    setFormData(updatedFormData);
    setShowSaveButton(validateFormData(updatedFormData));
  };
  return (
    <div className="fixedBottom-bar">
      {selectedRowList.length && (
        <h3>{selectedRowList.length} records selected</h3>
      )}
      <ul className="links-bottom">
        {stagesLookUp.length > 0 && (
          <li className={formData.workStatus.value ? 'active' : ''}>
            <strong>
              <ImageLoader className="imgFirst img-fluid " name="status.svg" />
              <ImageLoader
                className="imghover img-fluid"
                name="status-green.svg"
              />
            </strong>
            <span>
              <span className="statusHeading">Status</span>
              <span className="statusValue">
                {formData.workStatus.label
                  ? formData.workStatus.label
                  : 'Select'}
              </span>
            </span>
            <div className="dropDown-Menu">
              {stagesLookUp.map((workStatus, index) => (
                <div className="optionType" key={index}>
                  <div className="radio-panel">
                    <input
                      type="radio"
                      name="stage"
                      id={`stage-radio-${index}`}
                      value={workStatus.value}
                      checked={formData.workStatus.value === workStatus.value}
                      onChange={() => onChange('workStatus', workStatus)}
                      onClick={() => onClick('workStatus', '')}
                    />
                    <label htmlFor={`stage-radio-${index}`}>
                      {workStatus.label}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </li>
        )}
        {assignedToLookUp.length > 0 && (
          <li className={formData.assignedTo.value ? 'active' : ''}>
            <strong>
              <ImageLoader
                className="imgFirst img-fluid"
                name="assigned-to.svg"
              />
              <ImageLoader
                className="imghover img-fluid"
                name="assigned-to-green.svg"
              />
            </strong>
            <span>
              <span className="statusHeading">Assigned To</span>
              <span className="statusValue">
                {formData.assignedTo.label
                  ? formData.assignedTo.label
                  : 'Select'}
              </span>
            </span>
            <div className="dropDown-Menu">
              {assignedToLookUp.map((assignedTo, index) => (
                <div className="optionType" key={index}>
                  <div className="radio-panel">
                    <input
                      type="radio"
                      name="assignedTo"
                      id={`assignedTo-radio-${index}`}
                      value={assignedTo.value}
                      checked={formData.assignedTo.value === assignedTo.value}
                      onChange={() => onChange('assignedTo', assignedTo)}
                      onClick={() => onClick('assignedTo', '')}
                    />
                    <label htmlFor={`assignedTo-radio-${index}`}>
                      {assignedTo.label}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </li>
        )}
        {foodCategoryLookUp.length > 0 && (
          <li className={formData.foodCategory.value ? 'active' : ''}>
            <strong>
              <ImageLoader className="imgFirst img-fluid " name="status.svg" />
              <ImageLoader
                className="imghover img-fluid"
                name="status-green.svg"
              />
            </strong>
            <span>
              <span className="statusHeading">Food Category</span>
              <span className="statusValue">
                {formData.foodCategory.label
                  ? formData.foodCategory.label
                  : 'Select'}
              </span>
            </span>
            <div className="dropDown-Menu">
              {foodCategoryLookUp.map((foodCategory: LookUp, index: number) => (
                <div className="optionType" key={index}>
                  <div className="radio-panel">
                    <input
                      type="radio"
                      name="foodCategory"
                      id={`foodCategory-radio-${index}`}
                      value={foodCategory.value}
                      checked={
                        formData.foodCategory.value === foodCategory.value
                      }
                      onChange={() => onChange('foodCategory', foodCategory)}
                      onClick={() => onClick('foodCategory', '')}
                    />
                    <label htmlFor={`foodCategory-radio-${index}`}>
                      {foodCategory.label}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </li>
        )}
        {TASK_EDIT_PERMISSION.some((v) => authRoles?.includes(v)) && (
          <>
            <li className={formData.comment != '' ? 'active' : ''}>
              <strong>
                <ImageLoader
                  className="imgFirst img-fluid"
                  name="comment.svg"
                />
                <ImageLoader
                  className="imghover img-fluid"
                  name="comment-green.svg"
                />
              </strong>
              <span>
                <span className="statusHeading">Comment</span>
                <span className="statusValue">
                  {formData.comment ? formData.comment : 'Enter Here '}
                </span>
              </span>
              <div className="dropDown-Menu dropdownBig">
                <div className="optionType">
                  <div className="textBlock">
                    <textarea
                      name="comment"
                      value={formData.comment}
                      onChange={(e) =>
                        onChange('comment', e.currentTarget.value)
                      }
                      placeholder="Write your comment here"
                    />
                  </div>
                </div>
              </div>
            </li>
          </>
        )}
      </ul>

      <div className="btnSection-Fixed" aria-hidden="true">
        {showSaveButton && (
          <Link to="#" onClick={() => handleRecordSave(formData)}>
            Save Records
          </Link>
        )}
        <Link to="#" onClick={handleRecordCancel}>
          Cancel
        </Link>
      </div>
    </div>
  );
};
export default AssignWithCategory;
