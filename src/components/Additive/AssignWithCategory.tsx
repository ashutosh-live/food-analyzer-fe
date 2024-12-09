import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import { AdditiveTaskFormData, LookUp } from '../../utils/types';

import ImageLoader from '../ImageLoader';
import { TASK_EDIT_PERMISSION, TASK_STATUS } from '../../utils/constants';
import { useAppSelector } from '../../hooks';
import format from 'date-fns/format';

const getDefaultLookUpObject = () => ({
  value: '',
  label: '',
});

const validateFormData = ({
  assignedTo,
  foodCategory,
  workStatus,
  dueDate,
}: AdditiveTaskFormData) => {
  if (
    (assignedTo.value && foodCategory.length && workStatus.value && dueDate) ||
    (workStatus.value == TASK_STATUS.Quality_Review_Completed &&
      foodCategory.length)
  )
    return true;

  return false;
};

interface AssignWithCategoryProp {
  selectedRowList: [];
  stagesLookUp: LookUp[];
  assignedToLookUp: LookUp[];
  handleRecordSave: (formData: AdditiveTaskFormData) => void;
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
    foodCategory: [],
    workStatus: getDefaultLookUpObject(),
    assignedTo: getDefaultLookUpObject(),
    selectedRows: [],
    comment: '',
    dueDate: 0,
  });

  const [showSaveButton, setShowSaveButton] = useState(false);
  const [filterAssignedTo, setFilterAssignedTo] = useState<LookUp[]>([]);
  const [filterStages, setFilterStages] = useState<LookUp[]>([]);
  const [filterFoodCategory, setFilterFoodCategory] = useState<LookUp[]>([]);
  const [showAssignedTo, setShowAssignedTo] = useState(true);
  const [showComment, setShowComment] = useState(true);
  const [showDueDate, setShowDueDate] = useState(true);
  useEffect(() => {
    setFilterAssignedTo(assignedToLookUp);
    setFilterStages(stagesLookUp);
    setFilterFoodCategory(foodCategoryLookUp);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onChange = (name: string, value: LookUp | string) => {
    const updatedFormData = {
      ...formData,
      [name]: value,
    };
    setFormData(updatedFormData);
    setShowSaveButton(validateFormData(updatedFormData));
    // TLGC-292
    if (
      name == 'workStatus' &&
      +updatedFormData.workStatus.value == TASK_STATUS.Quality_Review_Completed
    ) {
      setShowAssignedTo(false);
      setShowComment(false);
      setShowDueDate(false);
    } else if (
      name == 'workStatus' &&
      +updatedFormData.workStatus.value != TASK_STATUS.Quality_Review_Completed
    ) {
      setShowAssignedTo(true);
      setShowComment(true);
      setShowDueDate(true);
    }
  };

  const onClick = (name: string, value: string | LookUp | Date | null) => {
    const updatedFormData = {
      ...formData,
      [name]: value,
    };
    setFormData(updatedFormData);
    setShowSaveButton(validateFormData(updatedFormData));
  };
  const handleFoodCategoryToggle = (category: LookUp) => {
    setFormData((formData) => {
      //const isSelected = formData.foodCategory.some( (item: LookUp) => item.value === category.value );
      const updatedCategories = [...formData.foodCategory, category];
      setShowSaveButton(validateFormData(formData));
      return { ...formData, foodCategory: updatedCategories };
    });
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

  const handleFoodCategoryChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const searchString = event.currentTarget.value;
    const filtered = foodCategoryLookUp.filter((entry) =>
      Object.values(entry).some(
        (val) =>
          typeof val === 'string' &&
          val.toLowerCase().includes(searchString.toLowerCase())
      )
    );
    setFilterFoodCategory(filtered);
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
                {filterStages.map((workStatus, index) => (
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
            </div>
          </li>
        )}
        {showAssignedTo && assignedToLookUp.length > 0 && (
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
              <div className="bottom-search">
                <input
                  type="text"
                  placeholder="Search..."
                  onChange={(e) => handleFoodCategoryChange(e)}
                />
                <button className="btn-search">
                  <ImageLoader className="img-fluid" name="search-icon.svg" />
                </button>
              </div>
              <div className="dropDown-Menu-scroll">
                {filterFoodCategory.map(
                  (foodCategory: LookUp, index: number) => (
                    <div className="optionType" key={index}>
                      <div className="checkbox-panel">
                        <input
                          type="checkbox"
                          name="foodCategory"
                          id={`foodCategory-checkbox-${index}`}
                          value={foodCategory.value}
                          //checked={formData.foodCategory.value === foodCategory.value}
                          checked={formData.foodCategory.some(
                            (item: LookUp) => item.value === foodCategory.value)}
                          onChange={() =>
                            //onChange('foodCategory', foodCategory)
                            handleFoodCategoryToggle(foodCategory)
                          }
                          //onClick={() => onClick('foodCategory', '')}
                        />
                        <label htmlFor={`foodCategory-checkbox-${index}`}> {foodCategory.label}</label>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </li>
        )}
        {showDueDate && (
          <li className={formData.dueDate != 0 ? 'active' : ''}>
            <strong>
              <ImageLoader className="imgFirst img-fluid" name="calendar.svg" />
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
        )}

        {showComment &&
          TASK_EDIT_PERMISSION.some((v) => authRoles?.includes(v)) && (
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
