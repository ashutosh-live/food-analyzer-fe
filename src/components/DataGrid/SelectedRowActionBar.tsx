import { useState } from 'react';
import { Link } from 'react-router-dom';
import DatePicker from 'react-datepicker';

import { LookUp } from '../../utils/types';

import ImageLoader from '../ImageLoader';
import format from 'date-fns/format';

const getDefaultLookUpObject = () => ({
  value: '',
  label: '',
});

const validateFormData = ({
  dueDate,
  comment,
  assignedTo,
  stage,
}: FormData) => {
  if (!dueDate) return false;

  if (!assignedTo.value) return false;

  if (!stage.value) return false;

  if (!comment) return false;

  return true;
};

interface FormData {
  dueDate: Date | null;
  assignedTo: LookUp;
  stage: LookUp;
  comment: '';
}

interface SelectedRowActionBarProp {
  selectedRowList: [];
  stagesLookUp: LookUp[];
  assignedToLookUp: LookUp[];
  handleRecordSave: VoidFunction;
}

const SelectedRowActionBar = ({
  selectedRowList,
  stagesLookUp,
  assignedToLookUp,
  handleRecordSave,
}: SelectedRowActionBarProp) => {
  const [formData, setFormData] = useState<FormData>({
    dueDate: new Date(),
    comment: '',
    stage: getDefaultLookUpObject(),
    assignedTo: getDefaultLookUpObject(),
  });

  const [showSaveButton, setShowSaveButton] = useState(false);

  const onChange = (name: string, value: string | LookUp | Date | null) => {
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
          <li>
            <strong>
              <ImageLoader className="imgFirst img-fluid " name="status.svg" />
              <ImageLoader
                className="imghover img-fluid"
                name="status-green.svg"
              />
            </strong>
            <span>
              {formData.stage.label ? formData.stage.label : 'Change Status'}
            </span>
            <ol className="dropDown-Menu">
              {stagesLookUp.map((stage, index) => (
                <li key={index}>
                  <div className="radio-panel">
                    <input
                      type="radio"
                      name="stage"
                      id={`stage-radio-${index}`}
                      value={stage.value}
                      checked={formData.stage.value === stage.value}
                      onChange={(e) => onChange(e.currentTarget.name, stage)}
                    />
                    <label htmlFor={`stage-radio-${index}`}>
                      {stage.label}
                    </label>
                  </div>
                </li>
              ))}
            </ol>
          </li>
        )}
        {assignedToLookUp.length > 0 && (
          <li>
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
              {formData.assignedTo.label
                ? formData.assignedTo.label
                : 'Assigned To'}
            </span>
            <ol className="dropDown-Menu">
              {assignedToLookUp.map((assignedTo, index) => (
                <li key={index}>
                  <div className="radio-panel">
                    <input
                      type="radio"
                      name="assignedTo"
                      id={`assignedTo-radio-${index}`}
                      value={assignedTo.value}
                      checked={formData.assignedTo.value === assignedTo.value}
                      onChange={(e) =>
                        onChange(e.currentTarget.name, assignedTo)
                      }
                    />
                    <label htmlFor={`assignedTo-radio-${index}`}>
                      {assignedTo.label}
                    </label>
                  </div>
                </li>
              ))}
            </ol>
          </li>
        )}
        <li>
          <strong>
            <ImageLoader className="imgFirst img-fluid" name="calendar.svg" />
            <ImageLoader
              className="imghover img-fluid"
              name="calendar-green.svg"
            />
          </strong>
          <span>
            {formData.dueDate
              ? format(formData.dueDate, 'dd-MM-yyyy')
              : 'Due Date'}
          </span>
          <ol className="dropDown-Menu flexWidth">
            <li>
              <DatePicker
                selected={formData.dueDate}
                onChange={(date) => onChange('dueDate', date)}
                placeholderText="Select date"
                inline
              />
            </li>
          </ol>
        </li>
        <li>
          <strong>
            <ImageLoader className="imgFirst img-fluid" name="comment.svg" />
            <ImageLoader
              className="imghover img-fluid"
              name="comment-green.svg"
            />
          </strong>
          <span>Comment</span>
          <ol className="dropDown-Menu dropdownBig">
            <li>
              <div className="textBlock">
                <textarea
                  name="comment"
                  value={formData.comment}
                  onChange={(e) =>
                    onChange(e.currentTarget.name, e.currentTarget.value)
                  }
                  placeholder="Write your comment here"
                />
              </div>
            </li>
          </ol>
        </li>
      </ul>
      {showSaveButton && (
        <div
          className="btnSection-Fixed"
          onClick={() => handleRecordSave(formData)}
        >
          <Link to="#">Save Records</Link>
        </div>
      )}
    </div>
  );
};
export default SelectedRowActionBar;
