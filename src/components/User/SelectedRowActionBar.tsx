import { useState } from 'react';
import { Link } from 'react-router-dom';

import { LookUp, UserStatusData } from '../../utils/types';

import ImageLoader from '../ImageLoader';

const getDefaultLookUpObject = () => ({
  value: '',
  label: '',
});

const validateFormData = ({ status }: UserStatusData) => {
  if (status.value != null) return true;

  return false;
};

interface SelectedRowActionBarProp {
  selectedRowList: [];
  statusLookUp: LookUp[];
  handleRecordSave: VoidFunction;
}

const SelectedRowActionBar = ({
  selectedRowList,
  statusLookUp,
  handleRecordSave,
}: SelectedRowActionBarProp) => {
  const [formData, setFormData] = useState<UserStatusData>({
    status: getDefaultLookUpObject(),
    selectedRows: [],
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

  return (
    <div className="fixedBottom-bar">
      {selectedRowList.length && (
        <h3>{selectedRowList.length} records selected</h3>
      )}
      <ul className="links-bottom">
        {statusLookUp.length > 0 && (
          <li className={formData.status.value != null ? 'active' : ''}>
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
                {formData.status.label ? formData.status.label : 'Select'}
              </span>
            </span>
            <div className="dropDown-Menu">
              {statusLookUp.map((stage, index) => (
                <div className="optionType" key={index}>
                  <div className="radio-panel">
                    <input
                      type="radio"
                      name="status"
                      id={`stage-radio-${index}`}
                      value={stage.value}
                      checked={formData.status.value === stage.value}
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
          </li>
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
    </div>
  );
};
export default SelectedRowActionBar;
