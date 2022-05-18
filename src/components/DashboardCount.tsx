import UnassignedSVG from '../assets/unassigned.svg';
import DownArrowSVG from '../assets/down-arrow.svg';
import ResearchPendingSVG from '../assets/research-pending.svg';
import UpArrowSVG from '../assets/up-arrow.svg';
import ResearchCompleteSVG from '../assets/research-completed.svg';
import ReworkPendingSVG from '../assets/rework-pending.svg';

const DashboardCount = () => (
  <div className="dashboard-bar">
    <div className="blockSection">
      <div className="block-first">
        <div className="iconSet">
          <img
            className="imgFirst img-fluid"
            src={UnassignedSVG}
            alt=""
            title=""
          />
        </div>
        <div className="count">
          <span>
            <img
              className="imgFirst img-fluid"
              src={DownArrowSVG}
              alt=""
              title=""
            />
          </span>
          <label>32.7%</label>
        </div>
        <div className="blockHead">
          <span>Unassigned</span>
          <h2>423</h2>
        </div>
      </div>
    </div>
    <div className="blockSection researchPending">
      <div className="block-first">
        <div className="iconSet">
          <img
            className="imgFirst img-fluid"
            src={ResearchPendingSVG}
            alt=""
            title=""
          />
        </div>
        <div className="count">
          <span>
            <img
              className="imgFirst img-fluid"
              src={UpArrowSVG}
              alt=""
              title=""
            />
          </span>
          <label>32.7%</label>
        </div>
        <div className="blockHead">
          <span>Research pending</span>
          <h2>13421</h2>
        </div>
      </div>
    </div>
    <div className="blockSection researchComplete">
      <div className="block-first">
        <div className="iconSet">
          <img
            className="imgFirst img-fluid"
            src={ResearchCompleteSVG}
            alt=""
            title=""
          />
        </div>
        <div className="count">
          <span>
            <img
              className="imgFirst img-fluid"
              src={UpArrowSVG}
              alt=""
              title=""
            />
          </span>
          <label>32.7%</label>
        </div>
        <div className="blockHead">
          <span>Research completed</span>
          <h2>786323</h2>
        </div>
      </div>
    </div>
    <div className="blockSection reworkPending">
      <div className="block-first">
        <div className="iconSet">
          <img
            className="imgFirst img-fluid"
            src={ReworkPendingSVG}
            alt=""
            title=""
          />
        </div>
        <div className="count">
          <span>
            <img
              className="imgFirst img-fluid"
              src={DownArrowSVG}
              alt=""
              title=""
            />
          </span>
          <label>32.7%</label>
        </div>
        <div className="blockHead">
          <span>Rework pending</span>
          <h2>542</h2>
        </div>
      </div>
    </div>
  </div>
);
export default DashboardCount;
