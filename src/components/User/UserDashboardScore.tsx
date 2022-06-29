import { USER_ROLE_LIST } from '../../utils/constants';
import type { TaskScoreDetail } from '../../utils/types';
import DashboardCountCard from '../DashboardCountCard';
type UserDashboardScoreProps = {
  roleScoreList: TaskScoreDetail[];
  handleScoreClick: (
    taskScore: TaskScoreDetail | Record<string, never>
  ) => void;
};
const UserDashboardScore = ({
  roleScoreList,
  handleScoreClick,
  selectedScore,
}: UserDashboardScoreProps) => (
  <div className="dashboard-bar">
    {USER_ROLE_LIST.map(({ ID, ROLE, TYPE, ICON }) => {
      console.log(roleScoreList);
      const dataItem = roleScoreList.find(({ statusId }) => statusId === ID);
      return (
        <DashboardCountCard
          key={ID}
          cardType={TYPE}
          cardLabel={ROLE}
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
export default UserDashboardScore;
