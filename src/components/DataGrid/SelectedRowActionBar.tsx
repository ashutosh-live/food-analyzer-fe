import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DatePicker from 'react-datepicker';

import { LookUp, TaskFormData } from '../../utils/types';

import ImageLoader from '../ImageLoader';
import format from 'date-fns/format';
import { TASK_EDIT_PERMISSION } from '../../utils/constants';

const getDefaultLookUpObject = () => ({
  value: '',
  label: '',
});

const validateFormData = ({
  dueDate,
  comment,
  assignedTo,
  stage,
}: TaskFormData) => {
  if (dueDate) return true;

  if (assignedTo.value) return true;

  if (stage.value) return true;

  if (comment) return true;

  return false;
};

interface SelectedRowActionBarProp {
  selectedRowList: [];
  stagesLookUp: LookUp[];
  assignedToLookUp: LookUp[];
  handleRecordSave: (formData: TaskFormData) => void;
  handleRecordCancel: VoidFunction;
  authRoles: string[];
}

const SelectedRowActionBar = ({
  selectedRowList,
  stagesLookUp,
  assignedToLookUp,
  handleRecordSave,
  handleRecordCancel,
  authRoles,
}: SelectedRowActionBarProp) => {
  const [formData, setFormData] = useState<TaskFormData>({
    dueDate: 0,
    comment: '',
    stage: getDefaultLookUpObject(),
    assignedTo: getDefaultLookUpObject(),
    selectedRows: [],
  });

  const [showSaveButton, setShowSaveButton] = useState(false);
  const [filterAssignedTo, setFilterAssignedTo] = useState<LookUp[]>([]);
  const [filterStages, setFilterStages] = useState<LookUp[]>([]);

  useEffect(() => {
    setFilterAssignedTo(assignedToLookUp);
    setFilterStages(stagesLookUp);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onChange = (name: string, value: string | LookUp | Date | null) => {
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
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const searchString = event.currentTarget.value;
    const filtered = assignedToLookUp.filter((entry) =>
      Object.values(entry).some(
        (val) =>
          typeof val === 'string' &&
          val.toLowerCase().includes(searchString.toLowerCase())
      )
    );
    setFilterAssignedTo(filtered);
  };
  const handleStatusChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const searchString = event.currentTarget.value;
    const filtered = stagesLookUp.filter((entry) =>
      Object.values(entry).some(
        (val) =>
          typeof val === 'string' &&
          val.toLowerCase().includes(searchString.toLowerCase())
      )
    );
    setFilterStages(filtered);
  };

  return (
    <div className="fixedBottom-bar">
      {selectedRowList.length && (
        <h3>{selectedRowList.length} records selected</h3>
      )}
      <ul className="links-bottom">
        {stagesLookUp.length > 0 && (
          <li className={formData.stage.value ? 'active' : ''}>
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
                {formData.stage.label ? formData.stage.label : 'Select'}
              </span>
            </span>
            <div className="dropDown-Menu">
              <div className="bottom-search">
                <input
                  type="text"
                  placeholder="Search..."
                  onChange={(e) => handleStatusChange(e)}
                />
                <button className="btn-search">
                  <ImageLoader className="img-fluid" name="search-icon.svg" />
                </button>
              </div>
              <div className="dropDown-Menu-scroll">
                {filterStages.map((stage, index) => (
                  <div className="optionType" key={index}>
                    <div className="radio-panel">
                      <input
                        type="radio"
                        name="stage"
                        id={`stage-radio-${index}`}
                        value={stage.value}
                        checked={formData.stage.value === stage.value}
                        onChange={(e) => onChange(e.currentTarget.name, stage)}
                        onClick={(e) => onClick(e.currentTarget.name, '')}
                      />
                      <label htmlFor={`stage-radio-${index}`}>
                        {stage.label}
                      </label>
                    </div>
                  </div>
                ))}
              </div>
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
              <div className="bottom-search">
                <input
                  type="text"
                  placeholder="Search..."
                  onChange={(e) => handleInputChange(e)}
                />
                <button className="btn-search">
                  <ImageLoader className="img-fluid" name="search-icon.svg" />
                </button>
              </div>
              <div className="dropDown-Menu-scroll">
                {filterAssignedTo.map((assignedTo, index) => (
                  <div className="optionType" key={index}>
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
                        onClick={(e) => onClick(e.currentTarget.name, '')}
                      />
                      <label htmlFor={`assignedTo-radio-${index}`}>
                        {assignedTo.label}
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </li>
        )}
        {TASK_EDIT_PERMISSION.some((v) => authRoles?.includes(v)) && (
          <>
            <li className={formData.dueDate != 0 ? 'active' : ''}>
              <strong>
                <ImageLoader
                  className="imgFirst img-fluid"
                  name="calendar.svg"
                />
                <ImageLoader
                  className="imghover img-fluid"
                  name="calendar-green.svg"
                />
              </strong>
              <span>
                <span className="statusHeading">Due Date</span>
                {formData.dueDate != 0 || '' ? (
                  <span className="statusValue dateClose">
                    {format(formData.dueDate, 'dd-MM-yyyy')}
                    <Link to="#" onClick={() => onChange('dueDate', '')}>
                      <ImageLoader name="close-icon-green.png" />
                    </Link>
                  </span>
                ) : (
                  <span className="statusValue dateClose">Select</span>
                )}
              </span>
              <div className="dropDown-Menu flexWidth">
                <div className="optionType">
                  <DatePicker
                    selected={formData.dueDate}
                    minDate={new Date()}
                    onChange={(date) => onChange('dueDate', date)}
                    placeholderText="Select date"
                    inline
                    isClearable={true}
                  />
                </div>
              </div>
            </li>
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
                        onChange(e.currentTarget.name, e.currentTarget.value)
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
export default SelectedRowActionBar;
