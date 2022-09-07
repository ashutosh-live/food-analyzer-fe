import { USER_ROLE_LIST } from '../../utils/constants';
import type { RoleScoreDetail } from '../../utils/types';
import DashboardCountCard from '../DashboardCountCard';
type UserDashboardScoreProps = {
  roleScoreList: RoleScoreDetail[];
  handleScoreClick: (
    taskScore: RoleScoreDetail | Record<string, never>
  ) => void;
  selectedScore: object;
};
const UserDashboardScore = ({
  roleScoreList,
  handleScoreClick,
  selectedScore,
}: UserDashboardScoreProps) => (
  <div className="dashboard-bar">
    {USER_ROLE_LIST.map(({ ID, ROLE, TYPE, ICON }) => {
      const dataItem = roleScoreList.find(({ roleName }) => roleName === ROLE);
      return (
        <DashboardCountCard
          key={ID}
          cardType={TYPE}
          cardLabel={ROLE}
          cardIcon={ICON}
          cardScore={dataItem?.count || 0}
          active={selectedScore?.value?.label === ROLE ? 'active' : ''}
          handleScoreClick={() =>
            handleScoreClick(
              selectedScore?.value?.label === ROLE ? {} : dataItem || {}
            )
          }
          //cardProgress={dataItem?.percentage || 0}
        />
      );
    })}
  </div>
);
export default UserDashboardScore;
