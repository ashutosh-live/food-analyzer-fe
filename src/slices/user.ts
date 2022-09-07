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
  rolesLookUp: LookUp[];
  isUserExist: boolean;
  isUserExistState: SERVICE_STATUS;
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
  rolesLookUp: [],
  isUserExist: false,
  isUserExistState: SERVICE_STATUS.IDLE,
};

export const userSlice = createSlice({
  name: 'user',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    clearError: (state) => {
      state.errorMsg = '';
    },
    inProgress: (state) => {
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    isUserExistProgress: (state) => {
      state.isUserExistState = SERVICE_STATUS.INPROGRESS;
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
    userUpdateFailed: (state) => {
      state.status = SERVICE_STATUS.FAILED;
    },
    userUpdateSucceeded: (state) => {
      state.status = SERVICE_STATUS.SUCCESS;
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
    updateUserStatusFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    updateUserStatusSucceeded: (state, action: PayloadAction<string>) => {
      state.successMsg = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    userExistSuccess: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
      state.isUserExist = false;
      state.isUserExistState = SERVICE_STATUS.SUCCESS;
    },
    userExistFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.successMsg = '';
      state.status = SERVICE_STATUS.FAILED;
      state.isUserExist = true;
      state.isUserExistState = SERVICE_STATUS.FAILED;
    },
  },
});

export const {
  clearError,
  inProgress,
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
  userUpdateSucceeded,
  userUpdateFailed,
  getRolesLookUpFailed,
  getRolesLookUpSucceeded,
  updateUserStatusFailed,
  updateUserStatusSucceeded,
  userExistSuccess,
  userExistFailed,
  isUserExistProgress,
} = userSlice.actions;

// The function below is called a thunk and allows us to perform async logic. It
// can be dispatched like a regular action: `dispatch(incrementAsync(10))`. This
// will call the thunk with the `dispatch` function as the first argument. Async
// code can then be executed and other actions can be dispatched
export const getUsersFilters = () => async (dispatch: AppDispatch) => {
  dispatch(usersFilterOptionsInProgress());
  const response = await UserService.usersFilterOptions();
  if (!response.status && !response.data) {
    dispatch(usersFilterOptionsFailed(response.message));
  } else {
    dispatch(usersFilterOptionsSucceeded(response.data.filterOptionsMap));
  }
};

export const getUsersGridData =
  (filters: object) => async (dispatch: AppDispatch) => {
    dispatch(usersGridDataInProgress());
    const response = await UserService.usersGridData(filters);
    if (!response.status) {
      dispatch(usersGridDataFailed(response.message));
    } else {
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
    dispatch(inProgress());
    const response = await UserService.updateUserDetails(updateDetails, userId);
    if (!response.status) {
      dispatch(userUpdateFailed());
      dispatch(toastNotifyError(response.message, response.data));
    } else {
      dispatch(userUpdateSucceeded());
      dispatch(toastNotifySucess(response.message));
      dispatch(getUserProfile(userId));
    }
  };
export const addUser =
  (updateDetails: UserDetails) => async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response = await UserService.addUserDetails(updateDetails);
    if (!response.status) {
      dispatch(userUpdateFailed());
      dispatch(toastNotifyError(response.message, response.data));
    } else {
      dispatch(userUpdateSucceeded());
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
    callback?: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(inProgress());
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
      callback && callback();
    }
  };

export const userExist = (email: string) => async (dispatch: AppDispatch) => {
  dispatch(isUserExistProgress());
  const response = await UserService.userExist(email);
  if (!response.status) {
    dispatch(userExistFailed(response.message));
  } else {
    dispatch(userExistSuccess(response.message));
  }
};
export default userSlice.reducer;
