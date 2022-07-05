import { TASK_STATUS_LIST } from '../utils/constants';
import type { TaskScoreDetail } from '../utils/types';
import DashboardCountCard from './DashboardCountCard';

// type TaskScoreCardProps = {
//   cardType: string;
//   cardStatus: string;
//   cardIcon: string;
//   cardScore: number;
//   active: string;
//   handleScoreClick: VoidFunction;
//   //cardProgress: string | number;
// };

// const TaskScoreCard = ({
//   cardType,
//   cardStatus,
//   cardIcon,
//   //cardProgress,
//   cardScore,
//   active,
//   handleScoreClick,
// }: TaskScoreCardProps) => (
//   <div
//     className={`blockSection ${active} ${cardType}`}
//     onClick={handleScoreClick}
//   >
//     <div className="block-first">
//       <div className="iconSet">
//         <ImageLoader className="imgFirst img-fluid" name={cardIcon} />
//       </div>
//       {/* <div className="count">
//         <span>
//           <ImageLoader
//             className="imgFirst img-fluid"
//             name={`${cardProgress < 50 ? 'down' : 'up'}-arrow.svg`}
//           />
//         </span>
//         <label className={cardProgress < 50 ? 'warn' : ''}>
//           {cardProgress}%
//         </label>
//       </div> */}
//       <div className="blockHead">
//         <span>{cardStatus}</span>
//         <h2>{cardScore}</h2>
//       </div>
//     </div>
//   </div>
// );
type DashboardScoreProps = {
  taskScoreList: TaskScoreDetail[];
  handleScoreClick: (
    taskScore: TaskScoreDetail | Record<string, never>
  ) => void;
};
const DashboardScore = ({
  taskScoreList,
  handleScoreClick,
  selectedScore,
}: DashboardScoreProps) => (
  <div className="dashboard-bar">
    {TASK_STATUS_LIST.map(({ ID, STATUS, TYPE, ICON }) => {
      const dataItem = taskScoreList.find(({ statusId }) => statusId === ID);
      return (
        <DashboardCountCard
          key={ID}
          cardType={TYPE}
          cardStatus={STATUS}
          cardIcon={ICON}
          cardScore={dataItem?.count || 0}
          active={selectedScore?.value?.value === ID ? 'active' : ''}
          handleScoreClick={() =>
            handleScoreClick(
              selectedScore?.value?.value === ID ? {} : dataItem || {}
            )
          }
          //cardProgress={dataItem?.percentage || 0}
        />
      );
    })}
  </div>
);
export default DashboardScore;
