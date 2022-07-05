import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  getUsersFilters,
  getUsersGridData,
  getUserScoreList,
  updateUsersStatus,
} from '../../slices/user';
import { USER_GRID_SETTINGS, USER_STATUS } from '../../utils/constants';
import {
  GRID_FILTER_TYPE,
  LookUp,
  SORT_ORDER,
  RoleScoreDetail,
  UserStatusData,
} from '../../utils/types';
import DataGrid, { computeFilters } from '../DataGrid';
import UserDateCell from '../DataGrid/UserDataCell';
import ImageLoader from '../ImageLoader';
import { setGridSelections } from '../../slices/dataGrid';
import UserDashboardScore from '../User/UserDashboardScore';
import SelectedRowActionBar from './SelectedRowActionBar';

const getGridFilterSelection = ({
  page = 1,
  sortKey = null,
  sortOrder = SORT_ORDER.NONE,
  searchString = '',
  selectedFilters = {},
  searchColumnList = computeFilters(USER_GRID_SETTINGS.filterList)
    .searchColumnList,
}) => {
  const filters = {
    page,
    ...(USER_GRID_SETTINGS.limit ? { limit: USER_GRID_SETTINGS.limit } : {}),
    ...(sortKey ? { sortKey, sortOrder } : {}),
    ...(searchString !== ''
      ? {
          searchColumnList: searchColumnList.map(({ id }) => id),
          searchString,
        }
      : {}),
    ...Object.keys(selectedFilters).reduce((acc, filterKey) => {
      const { type: filterType, value: filterVal } = selectedFilters[filterKey];
      if (filterType === GRID_FILTER_TYPE.SELECT) {
        return filterVal ? { ...acc, [filterKey]: filterVal.value } : acc;
      }
      return filterVal.start && filterVal.end
        ? {
            ...acc,
            [filterKey]: `${filterVal.start}-${filterVal.end}`,
          }
        : acc;
    }, {}),
  };
  return filters;
};

const UsersList = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [isActive, setActive] = useState(true);
  const usersGridFilterOptions = useAppSelector(
    (state) => state.user.usersFilterOptions
  );
  const usersGridData = useAppSelector((state) => state.user.usersGridData);
  const [selectedRowList, setSelectedRowList] = useState([]);
  const dataGridSelections =
    useAppSelector((state) => state.dataGrid[USER_GRID_SETTINGS.dataGridID]) ||
    {};
  const roleScoreList = useAppSelector((state) => state.user.roleScoreList);
  const statusLookUp: LookUp[] = [
    {
      value: 1,
      label: 'Active',
    },
    {
      value: 2,
      label: 'InActive',
    },
  ];
  useEffect(() => {
    dispatch(getUserScoreList());
    dispatch(getUsersGridData(getGridFilterSelection(dataGridSelections)));
    dispatch(getUsersFilters());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRowClick = (rowItem: { id: any }) => {
    navigate(`/users/${rowItem.id}`);
  };

  const handleGridAttrChange = (val: any) => {
    dispatch(getUsersGridData(getGridFilterSelection(val)));
  };
  const handleToggle = () => {
    setActive(!isActive);
  };

  const updateUserStatus = (formData: UserStatusData) => {
    setSelectedRowList([]);
    dispatch(
      updateUsersStatus(formData, selectedRowList, () => {
        dispatch(getUserScoreList());
        dispatch(getUsersGridData(getGridFilterSelection(dataGridSelections)));
      })
    );
  };
  const handleScoreClick = ({
    roleId: value,
    roleName: label,
  }: RoleScoreDetail | Record<string, never>) => {
    const { dataGridID, paginationLimit = 5, limit = 10 } = USER_GRID_SETTINGS;
    const updatedSelections = {
      ...dataGridSelections,
      page: 1,
      selectedFilters: {
        ...(dataGridSelections.selectedFilters || {}),
        role: {
          type: GRID_FILTER_TYPE.SELECT,
          value: value ? { value, label } : null,
        },
      },
    };
    dispatch(getUsersGridData(getGridFilterSelection(updatedSelections)));
    dispatch(
      setGridSelections({
        dataGridID,
        paginationLimit,
        limit,
        updatedSelections,
      })
    );
  };
  console.log(usersGridData);
  return (
    <>
      <section className="middle-wrapper">
        <div className="container-fluid">
          <div className="row">
            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
              <div className="main-title">
                <h1>Users Dashboard</h1>
                <div className="rightAction-btn">
                  <div className="addMore-btn">
                    <Link to="/users/add-user" className="">
                      Add User
                      <span>
                        <ImageLoader
                          name="add-icon.png"
                          className="imgFirst img-fluid"
                        />
                        <ImageLoader
                          name="add-icon-green.png"
                          className="imghover img-fluid"
                        />
                      </span>
                    </Link>
                  </div>
                  <div className="toggleSwitches">
                    <Link to="" className="" onClick={handleToggle}>
                      {isActive ? 'Hide' : 'Show'}
                      <span>
                        <ImageLoader
                          name="show.svg"
                          className="imgFirst img-fluid"
                        />
                        <ImageLoader
                          name="show-green.svg"
                          className="imghover img-fluid"
                        />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
              {isActive && (
                <UserDashboardScore
                  roleScoreList={roleScoreList}
                  handleScoreClick={handleScoreClick}
                  selectedScore={dataGridSelections?.selectedFilters?.role}
                />
              )}
            </div>
          </div>
          <DataGrid
            dataGridSettings={USER_GRID_SETTINGS}
            gridData={{
              ...usersGridData,
              totalResultCount: usersGridData.totalResultCount,
              page: usersGridData.page - 1,
            }}
            filterOptionsMap={usersGridFilterOptions}
            onAttrChange={handleGridAttrChange}
            selectedRowList={selectedRowList}
            onRowsSelect={(rowList) => {
              setSelectedRowList(rowList);
            }}
            onRowClick={handleRowClick}
            customColumns={{
              assignedTo: UserDateCell,
              lastUpdatedBy: UserDateCell,
            }}
          />
        </div>
      </section>
      {selectedRowList.length > 0 && (
        <SelectedRowActionBar
          selectedRowList={selectedRowList}
          statusLookUp={USER_STATUS}
          handleRecordSave={(formData: UserStatusData) =>
            updateUserStatus(formData)
          }
        />
      )}
    </>
  );
};

export default UsersList;
