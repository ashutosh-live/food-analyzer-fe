import { Link } from 'react-router-dom';

import ImageLoader from '../ImageLoader';

const SelectedRowActionBar = () => {
  return (
    <div className="fixedBottom-bar">
      <h3>3 records selected</h3>
      <ul className="links-bottom">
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
            <li>
              <Link to="javascript:void(0)">
                <div className="radio-panel">
                  <input type="radio" name="radio-group" id="radio1" value="" />
                  <label htmlFor="radio1">Research pending</label>
                </div>
              </Link>
            </li>
            <li>
              <Link to="javascript:void(0)">
                <div className="radio-panel">
                  <input type="radio" name="radio-group" id="radio2" value="" />
                  <label htmlFor="radio2">Quality Review pending</label>
                </div>
              </Link>
            </li>
            <li>
              <Link to="javascript:void(0)">
                <div className="radio-panel">
                  <input type="radio" name="radio-group" id="radio3" value="" />
                  <label htmlFor="radio3">Supervisor Review pending</label>
                </div>
              </Link>
            </li>
          </ol>
        </li>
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
            <li>
              <Link to="javascript:void(0)">
                <div className="radio-panel">
                  <input type="radio" name="radio-group" id="radio1" value="" />
                  <label htmlFor="radio1">Research pending</label>
                </div>
              </Link>
            </li>
            <li>
              <Link to="javascript:void(0)">
                <div className="radio-panel">
                  <input type="radio" name="radio-group" id="radio2" value="" />
                  <label htmlFor="radio2">Quality Review pending</label>
                </div>
              </Link>
            </li>
            <li>
              <Link to="javascript:void(0)">
                <div className="radio-panel">
                  <input type="radio" name="radio-group" id="radio3" value="" />
                  <label htmlFor="radio3">Supervisor Review pending</label>
                </div>
              </Link>
            </li>
          </ol>
        </li>
        <li>
          <strong>
            <ImageLoader className="imgFirst img-fluid" name="calendar.svg" />
            <ImageLoader
              className="imghover img-fluid"
              name="calendar-green.svg"
            />
          </strong>
          <span>Due Date</span>
          <ol className="dropDown-Menu">
            <li>
              <Link to="javascript:void(0)">
                <div className="radio-panel">
                  <input type="radio" name="radio-group" id="radio1" value="" />
                  <label htmlFor="radio1">Research pending</label>
                </div>
              </Link>
            </li>
            <li>
              <Link to="javascript:void(0)">
                <div className="radio-panel">
                  <input type="radio" name="radio-group" id="radio2" value="" />
                  <label htmlFor="radio2">Quality Review pending</label>
                </div>
              </Link>
            </li>
            <li>
              <Link to="javascript:void(0)">
                <div className="radio-panel">
                  <input type="radio" name="radio-group" id="radio3" value="" />
                  <label htmlFor="radio3">Supervisor Review pending</label>
                </div>
              </Link>
            </li>
          </ol>
        </li>
        <li>
          <strong>
            <img
              className="imgFirst img-fluid"
              src="img/comment.svg"
              alt=""
              title=""
            />
            <img
              className="imghover img-fluid"
              src="img/comment-green.svg"
              alt=""
              title=""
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
        <Link to="javascript:void(0)">Save Records</Link>
      </div>
    </div>
  );
};
export default SelectedRowActionBar;
