import { TASK_STATUS_LIST } from '../utils/constants';
import type { TaskScoreDetail } from '../slices/plant';

import ImageLoader from './ImageLoader';

type TaskScoreCardProps = {
  cardType: string;
  cardStatus: string;
  cardIcon: string;
  cardScore: number;
  //cardProgress: string | number;
};

type DashboardScoreProps = {
  taskScoreList: TaskScoreDetail[];
};

const TaskScoreCard = ({
  cardType,
  cardStatus,
  cardIcon,
  cardScore,
  //cardProgress,
}: TaskScoreCardProps) => (
  <div className={`blockSection ${cardType}`}>
    <div className="block-first">
      <div className="iconSet">
        <ImageLoader className="imgFirst img-fluid" name={cardIcon} />
      </div>
      {/* <div className="count">
        <span>
          <ImageLoader
            className="imgFirst img-fluid"
            name={`${cardProgress < 50 ? 'down' : 'up'}-arrow.svg`}
          />
        </span>
        <label className={cardProgress < 50 ? 'warn' : ''}>
          {cardProgress}%
        </label>
      </div> */}
      <div className="blockHead">
        <span>{cardStatus}</span>
        <h2>{cardScore}</h2>
      </div>
    </div>
  </div>
);

const DashboardScore = ({ taskScoreList }: DashboardScoreProps) => (
  <div className="dashboard-bar">
    {TASK_STATUS_LIST.map(({ ID, STATUS, TYPE, ICON }) => {
      const dataItem = taskScoreList.find(({ statusId }) => statusId === ID);
      return (
        <TaskScoreCard
          key={ID}
          cardType={TYPE}
          cardStatus={STATUS}
          cardIcon={ICON}
          cardScore={dataItem?.count || 0}
          //cardProgress={dataItem?.percentage || 0}
        />
      );
    })}
  </div>
);
export default DashboardScore;
