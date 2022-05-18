import { TASK_STATUS_LIST } from '../utils/constants';
import type { TaskScoreDetail } from '../slices/plant';

type TaskScoreCardProps = {
  cardType: string;
  cardStatus: string;
  cardScore: number;
  cardProgress: number;
};

type DashboardScoreProps = {
  taskScoreList: TaskScoreDetail[];
};

const TaskScoreCard = ({
  cardType,
  cardStatus,
  cardScore,
  cardProgress,
}: TaskScoreCardProps) => (
  <div className={`blockSection ${cardType}`}>
    <div className="block-first">
      <div className="iconSet">
        <svg
          width="24px"
          height="24px"
          viewBox="0 0 24 24"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
        >
          <g
            id="5-May"
            stroke="none"
            strokeWidth="1"
            fill="none"
            fillRule="evenodd"
          >
            <g
              id="Dashboard-1.1-wider"
              transform="translate(-62.000000, -248.000000)"
            >
              <g id="Group-8" transform="translate(53.000000, 239.000000)">
                <g id="User-3" transform="translate(9.000000, 9.000000)">
                  <path d="M24,0 L24,24 L0,24 L0,0 L24,0 Z" id="Vector"></path>
                  <g
                    id="Group"
                    transform="translate(2.750000, 2.750000)"
                    stroke="#FFFFFF"
                    strokeDasharray="0,0"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  >
                    <g fillRule="nonzero" id="Vector">
                      <path d="M0,5.15000153 L0,3.08000183 C0,1.37000179 1.38000178,0 3.08000183,0 L5.24000549,0"></path>
                      <path d="M18.3500061,5.15000153 L18.3500061,3.08000183 C18.3500061,1.37000179 16.9699891,0 15.269989,0 L13.1100006,0"></path>
                      <path d="M0,13.2699966 L0,15.3399963 C0,17.0499964 1.38000178,18.4199982 3.08000183,18.4199982 L5.24000549,18.4199982"></path>
                      <path d="M18.3500061,13.2699966 L18.3500061,15.3399963 C18.3500061,17.0499964 16.9699891,18.4199982 15.269989,18.4199982 L13.1100006,18.4199982"></path>
                    </g>
                    <g transform="translate(4.070007, 3.010002)" id="Vector">
                      <path d="M4.97999573,4.93999481 C3.61585236,4.93999481 2.50999451,3.83414459 2.50999451,2.47000122 C2.50999451,1.10585785 3.61585236,0 4.97999573,0 C6.3441391,0 7.44999695,1.10585785 7.44999695,2.47000122 C7.44999695,3.83414459 6.3441391,4.93999481 4.97999573,4.93999481 Z"></path>
                      <path
                        d="M0,11.7699966 L0,10.3600006 C0,8.72000062 1.32999146,7.40000153 2.95999146,7.40000153 L7.38999939,7.40000153 C9.02999938,7.40000153 10.3500061,8.73000062 10.3500061,10.3600006 L10.3500061,11.7699966"
                        fillRule="nonzero"
                      ></path>
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </svg>
      </div>
      <div className="count">
        <span>
          <svg
            width="7px"
            height="9px"
            viewBox="0 0 7 9"
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink"
          >
            <g
              id="5-May"
              stroke="none"
              strokeWidth="1"
              fill="none"
              fillRule="evenodd"
              strokeDasharray="0,0"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <g
                id="Dashboard-1.1-wider"
                transform="translate(-298.000000, -230.000000)"
                fillRule="nonzero"
                stroke="#FB745C"
                strokeWidth="1.3"
              >
                <g id="Group-9" transform="translate(299.000000, 229.000000)">
                  <g id="Group-2" transform="translate(0.000000, 2.000000)">
                    <line x1="2.5" y1="0" x2="2.5" y2="7" id="Vector"></line>
                    <line
                      x1="2.5"
                      y1="7"
                      x2="5"
                      y2="4.71428571"
                      id="Vector"
                    ></line>
                    <line
                      x1="2.5"
                      y1="7"
                      x2="0"
                      y2="4.71428571"
                      id="Vector"
                    ></line>
                  </g>
                </g>
              </g>
            </g>
          </svg>
        </span>
        <label>{cardProgress}%</label>
      </div>
      <div className="blockHead">
        <span>{cardStatus}</span>
        <h2>{cardScore}</h2>
      </div>
    </div>
  </div>
);

const DashboardScore = ({ taskScoreList }: DashboardScoreProps) => (
  <div className="dashboard-bar">
    {TASK_STATUS_LIST.map(({ ID, STATUS, TYPE }) => {
      const dataItem = taskScoreList.find(
        ({ plantStatusId }) => plantStatusId === ID
      );
      return (
        <TaskScoreCard
          key={ID}
          cardType={TYPE}
          cardStatus={STATUS}
          cardScore={dataItem?.count || 0}
          cardProgress={dataItem?.percentage || 0}
        />
      );
    })}
  </div>
);
export default DashboardScore;
