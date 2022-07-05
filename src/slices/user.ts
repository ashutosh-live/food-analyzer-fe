import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as UserService from '../services/user';

import {
  SERVICE_STATUS,
  GridData,
  GridFilterOptionsMap,
  UserDetails,
  RoleScoreDetail,
  LookUp,
  UserStatusData,
  GridRow,
  UpdateUserStatus,
} from '../utils/types';
import { toastNotifyError, toastNotifySucess } from './toast';

// Define a type for the slice state
interface UserDashboardDetail {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  usersFilterOptions: GridFilterOptionsMap;
  usersGridData: GridData;
  roleScoreList: RoleScoreDetail[];
  userDetails: UserDetails | null;
  profileStatus: SERVICE_STATUS;
  rolesLookUp: LookUp[];
}

// Define the initial state using that type
const initialState: UserDashboardDetail = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  usersFilterOptions: {},
  usersGridData: {},
  roleScoreList: [],
  userDetails: null,
  profileStatus: SERVICE_STATUS.IDLE,
  rolesLookUp: [],
};

export const userSlice = createSlice({
  name: 'user',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    clearError: (state) => {
      state.errorMsg = '';
    },
    userScoreInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.roleScoreList = [];
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    userScoreSucceeded: (state, action: PayloadAction<RoleScoreDetail[]>) => {
      state.roleScoreList = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    userScoreFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.roleScoreList = [];
      state.status = SERVICE_STATUS.FAILED;
    },
    usersGridDataInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    usersGridDataFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.usersGridData = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    usersGridDataSucceeded: (state, action) => {
      state.usersGridData = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    usersFilterOptionsInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.usersFilterOptions = {};
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    usersFilterOptionsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.usersFilterOptions = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    usersFilterOptionsSucceeded: (state, action) => {
      state.usersFilterOptions = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getUserProfileProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.userDetails = {};
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    getUserProfileSucceeded: (state, action) => {
      state.userDetails = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getUserProfileFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.userDetails = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    userUpdateInProgress: (state) => {
      state.profileStatus = SERVICE_STATUS.INPROGRESS;
    },
    userUpdateFailed: (state) => {
      state.profileStatus = SERVICE_STATUS.SUCCESS;
    },
    userUpdateSucceeded: (state, action: PayloadAction<UserDetails | null>) => {
      const prevState = JSON.parse(JSON.stringify(state.userDetails));
      const user = action.payload;
      const updatedUserDetails = {
        ...prevState,
        firstName: user?.firstName || prevState.firstName,
        lastName: user?.lastName || prevState.lastName,
        phone: user?.phone || prevState.phone,
        address: user?.address || prevState.address,
        avatar: user?.avatar || prevState.avatar,
        roleIds: user?.roleIds || prevState.roleIds,
        status: user?.status || prevState.status,
      };
      state.profileStatus = SERVICE_STATUS.SUCCESS;
      state.userDetails = updatedUserDetails;
    },
    // LookUp for roles
    getRolesLookUpFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    getRolesLookUpSucceeded: (state, action: PayloadAction<[]>) => {
      state.errorMsg = '';
      state.rolesLookUp = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    updateUserStatusInProgress: (state) => {
      state.profileStatus = SERVICE_STATUS.INPROGRESS;
    },
    updateUserStatusFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    updateUserStatusSucceeded: (state, action: PayloadAction<string>) => {
      state.successMsg = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
  },
});

export const {
  clearError,
  userScoreInProgress,
  userScoreSucceeded,
  userScoreFailed,
  usersFilterOptionsFailed,
  usersFilterOptionsSucceeded,
  usersFilterOptionsInProgress,
  usersGridDataFailed,
  usersGridDataSucceeded,
  usersGridDataInProgress,
  getUserProfileProgress,
  getUserProfileSucceeded,
  getUserProfileFailed,
  userUpdateInProgress,
  userUpdateSucceeded,
  userUpdateFailed,
  getRolesLookUpFailed,
  getRolesLookUpSucceeded,
  updateUserStatusInProgress,
  updateUserStatusFailed,
  updateUserStatusSucceeded,
} = userSlice.actions;

// The function below is called a thunk and allows us to perform async logic. It
// can be dispatched like a regular action: `dispatch(incrementAsync(10))`. This
// will call the thunk with the `dispatch` function as the first argument. Async
// code can then be executed and other actions can be dispatched
export const getUsersFilters = () => async (dispatch: AppDispatch) => {
  dispatch(usersFilterOptionsInProgress());
  const response = await UserService.usersFilterOptions();
  console.log(response.data.filterOptionsMap);
  if (!response.status && !response.data) {
    dispatch(usersFilterOptionsFailed(response.message));
  } else {
    dispatch(usersFilterOptionsSucceeded(response.data.filterOptionsMap));
  }
};

export const getUsersGridData = (filters) => async (dispatch: AppDispatch) => {
  dispatch(usersGridDataInProgress());
  const response = await UserService.usersGridData(filters);
  if (!response.status) {
    dispatch(usersGridDataFailed(response.message));
  } else {
    //console.log(response.data);
    dispatch(usersGridDataSucceeded(response.data));
  }
};
export const getUserScoreList = () => async (dispatch: AppDispatch) => {
  dispatch(userScoreInProgress());
  const response = await UserService.userDashboardCount();
  if (!response.status) {
    dispatch(userScoreFailed(response.message));
  } else {
    dispatch(userScoreSucceeded(response.data));
  }
};

export const getUserProfile =
  (userId: number) => async (dispatch: AppDispatch) => {
    dispatch(getUserProfileProgress());
    const response = await UserService.getUserDetails(userId);
    if (!response.status) {
      dispatch(getUserProfileFailed(response.message));
    } else {
      dispatch(getUserProfileSucceeded(response.data));
    }
  };

export const updateUserDetails =
  (updateDetails: UserDetails, userId: number) =>
  async (dispatch: AppDispatch) => {
    console.log(userId);
    dispatch(userUpdateInProgress());
    const response = await UserService.updateUserDetails(updateDetails, userId);
    if (!response.status) {
      dispatch(userUpdateFailed());
      dispatch(toastNotifyError(response.message, response.data));
    } else {
      dispatch(userUpdateSucceeded(updateDetails));
      dispatch(toastNotifySucess(response.message));
    }
  };
export const addUser =
  (updateDetails: UserDetails) => async (dispatch: AppDispatch) => {
    dispatch(userUpdateInProgress());
    const response = await UserService.addUserDetails(updateDetails);
    if (!response.status) {
      dispatch(userUpdateFailed());
      dispatch(toastNotifyError(response.message, response.data));
    } else {
      dispatch(userUpdateSucceeded(updateDetails));
      dispatch(toastNotifySucess(response.message));
    }
  };

export const getRolesList = () => async (dispatch: AppDispatch) => {
  const response = await UserService.getRolesList();
  if (!response.status) {
    dispatch(getRolesLookUpFailed(response.message));
  } else {
    dispatch(getRolesLookUpSucceeded(response.data));
  }
};

export const updateUsersStatus =
  (
    statusFormData: UserStatusData,
    selectedRowList: [],
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    statusFormData.selectedRows = selectedRowList;
    const userData: UpdateUserStatus = {
      userId: 0,
      status: +statusFormData['status'].value,
    };

    const userDataArr: UpdateUserStatus[] = [];
    statusFormData.selectedRows.map((rowData: GridRow) => {
      userDataArr.push({ ...userData, userId: +rowData.id });
    });

    const response = await UserService.updateUsersStatus(userDataArr);
    if (!response.status) {
      dispatch(updateUserStatusFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(updateUserStatusSucceeded(response.message));
      dispatch(toastNotifySucess(response.message));
      callback();
    }
  };

export default userSlice.reducer;
