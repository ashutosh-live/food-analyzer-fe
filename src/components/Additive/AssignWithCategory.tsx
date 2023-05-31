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

const validateFormData = ({ assignedTo }: AdditiveTaskFormData) => {
  if (assignedTo.value) return true;

  return false;
};

interface AssignWithCategoryProp {
  selectedRowList: [];
  assignedToLookUp: LookUp[];
  handleRecordSave: VoidFunction;
  authRoles: string[];
  handleRecordCancel: VoidFunction;
}

const AssignWithCategory = ({
  selectedRowList,
  assignedToLookUp,
  handleRecordSave,
  handleRecordCancel,
  authRoles,
}: AssignWithCategoryProp) => {
  const { foodCategoryLookUp, productCategoryLookUp } = useAppSelector(
    (state) => state.additiveDetail
  );
  const [formData, setFormData] = useState<AdditiveTaskFormData>({
    foodCategory: getDefaultLookUpObject(),
    productCategory: getDefaultLookUpObject(),
    assignedTo: getDefaultLookUpObject(),
    selectedRows: [],
    comment: '',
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

  const onClick = (name: string, value: string | LookUp | Date | null) => {
    const updatedFormData = {
      ...formData,
      [name]: value,
    };
    setFormData(updatedFormData);
    setShowSaveButton(validateFormData(updatedFormData));
  };
  console.log(foodCategoryLookUp);
  return (
    <div className="fixedBottom-bar">
      {selectedRowList.length && (
        <h3>{selectedRowList.length} records selected</h3>
      )}
      <ul className="links-bottom">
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
                      id={`stage-radio-${index}`}
                      value={foodCategory.value}
                      checked={
                        formData.foodCategory.value === foodCategory.value
                      }
                      onChange={(e) =>
                        onChange(e.currentTarget.name, foodCategory)
                      }
                      onClick={(e) => onClick(e.currentTarget.name, '')}
                    />
                    <label htmlFor={`stage-radio-${index}`}>
                      {foodCategory.label}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </li>
        )}
        {productCategoryLookUp.length > 0 && (
          <li className={formData.productCategory.value ? 'active' : ''}>
            <strong>
              <ImageLoader className="imgFirst img-fluid " name="status.svg" />
              <ImageLoader
                className="imghover img-fluid"
                name="status-green.svg"
              />
            </strong>
            <span>
              <span className="statusHeading">Product Category</span>
              <span className="statusValue">
                {formData.productCategory.label
                  ? formData.productCategory.label
                  : 'Select'}
              </span>
            </span>
            <div className="dropDown-Menu">
              {productCategoryLookUp.map(
                (productCategory: LookUp, index: number) => (
                  <div className="optionType" key={index}>
                    <div className="radio-panel">
                      <input
                        type="radio"
                        name="productCategory"
                        id={`stage-radio-${index}`}
                        value={productCategory.value}
                        checked={
                          formData.productCategory.value ===
                          productCategory.value
                        }
                        onChange={(e) =>
                          onChange(e.currentTarget.name, productCategory)
                        }
                        onClick={(e) => onClick(e.currentTarget.name, '')}
                      />
                      <label htmlFor={`stage-radio-${index}`}>
                        {productCategory.label}
                      </label>
                    </div>
                  </div>
                )
              )}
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
      {showSaveButton && (
        <div
          className="btnSection-Fixed"
          onClick={() => handleRecordSave(formData)}
          aria-hidden="true"
        >
          <Link to="#">Save Records</Link>
        </div>
      )}
      <div
        className="btnSection-Fixed"
        onClick={handleRecordCancel}
        aria-hidden="true"
      >
        <Link to="#">Cancel</Link>
      </div>
    </div>
  );
};
export default AssignWithCategory;
