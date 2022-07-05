import { TASK_STATUS_LIST } from '../../utils/constants';
import type { TaskScoreDetail } from '../../utils/types';
import DashboardCountCard from '../DashboardCountCard';
type AdditiveDashboardScoreProps = {
  taskScoreList: TaskScoreDetail[];
  handleScoreClick: (
    taskScore: TaskScoreDetail | Record<string, never>
  ) => void;
};
const AdditiveDashboardScore = ({
  taskScoreList,
  handleScoreClick,
  selectedScore,
}: AdditiveDashboardScoreProps) => (
  <div className="dashboard-bar">
    {TASK_STATUS_LIST.map(({ ID, STATUS, TYPE, ICON }) => {
      const dataItem = taskScoreList.find(({ statusId }) => statusId === ID);
      return (
        <DashboardCountCard
          key={ID}
          cardType={TYPE}
          cardLabel={STATUS}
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
export default AdditiveDashboardScore;
