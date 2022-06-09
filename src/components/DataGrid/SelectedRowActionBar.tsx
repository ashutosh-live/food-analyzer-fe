import { useState } from 'react';
import { Link } from 'react-router-dom';
import DatePicker from 'react-datepicker';

import { LookUp } from '../../utils/types';

import ImageLoader from '../ImageLoader';
interface SelectedRowActionBarProp {
  selectedRowList: [];
  stages: LookUp[];
  assignedToLookUp: LookUp[];
}

const SelectedRowActionBar = ({
  selectedRowList,
  stages,
  assignedToLookUp,
}: SelectedRowActionBarProp) => {
  const [selectedDate, setSelectedDate] = useState(null);
  return (
    <div className="fixedBottom-bar">
      <h3>{selectedRowList.length} records selected</h3>
      <ul className="links-bottom">
        {stages.length > 0 && (
          <li>
            <strong>
              <ImageLoader className="imgFirst img-fluid" name="status.svg" />
              <ImageLoader
                className="imghover img-fluid"
                name="status-green.svg"
              />
            </strong>
            <span>Change Status</span>
            <ol className="dropDown-Menu">
              {stages.map((stage, index) => (
                <li key={index}>
                  <Link to="#">
                    <div className="radio-panel">
                      <input
                        type="radio"
                        name="radio-group"
                        id="radio1"
                        value={stage.value}
                      />
                      <label htmlFor="radio1">{stage.label}</label>
                    </div>
                  </Link>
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
            <span>Assigned To</span>
            <ol className="dropDown-Menu">
              {assignedToLookUp.map((assignedTo, index) => (
                <li key={index}>
                  <Link to="javascript:void(0)">
                    <div className="radio-panel">
                      <input
                        type="radio"
                        name="radio-group"
                        id="radio1"
                        value={assignedTo.value}
                      />
                      <label htmlFor="radio1">{assignedTo.label}</label>
                    </div>
                  </Link>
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
          <span>Due Date</span>
          <ol className="dropDown-Menu flexWidth">
            <li>
              <DatePicker
                selected={selectedDate}
                onChange={setSelectedDate}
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
                <textarea placeholder="Write your comment here"></textarea>
                <button className="btnSave" value="" type="button">
                  Save
                </button>
              </div>
            </li>
          </ol>
        </li>
      </ul>
      <div className="btnSection-Fixed">
        <Link to="#">Save Records</Link>
      </div>
    </div>
  );
};
export default SelectedRowActionBar;
