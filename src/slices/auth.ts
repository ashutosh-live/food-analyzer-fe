import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { RootState, AppDispatch } from '../store';
import * as AuthService from '../services/auth';

import { SERVICE_STATUS } from '../utils/types';
import { toastNotifyError, toastNotifySucess } from './toast';

interface UserDetails {
  email?: string;
  firstName?: string;
  lastName?: string;
  id?: number;
  phone?: string;
  address?: string;
  avatar?: string;
  roleIds?: number[];
  token?: string;
  userRole?: string[];
}

// Define a type for the slice state
interface AuthState {
  status: SERVICE_STATUS;
  errorMsg: string | object;
  successMsg: string;
  userDetails: UserDetails | null;
  profileStatus: SERVICE_STATUS;
  authRoles?: number[];
  authRolesLabel?: string[];
}

// Define the initial state using that type
const initialState: AuthState = {
  status: SERVICE_STATUS.FAILED,
  errorMsg: '',
  successMsg: '',
  userDetails: null,
  profileStatus: SERVICE_STATUS.IDLE,
  authRoles: [],
  authRolesLabel: [],
};

export const authSlice = createSlice({
  name: 'auth',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    clearError: (state) => {
      state.errorMsg = '';
    },
    logout: () => {
      // We do not need to make any changes in state as we remove session storage completely in store.ts
    },
    // Use the PayloadAction type to declare the contents of `action.payload`
    loginFailed: (state, action: PayloadAction<object>) => {
      state.errorMsg = action.payload;
      state.userDetails = null;
      state.status = SERVICE_STATUS.FAILED;
    },
    loginSucceeded: (state, action: PayloadAction<UserDetails>) => {
      state.userDetails = action.payload;
      state.authRoles = action.payload.roleIds;
      state.authRolesLabel = action.payload.userRole;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    loginInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.userDetails = null;
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    profileUpdateInProgress: (state) => {
      state.profileStatus = SERVICE_STATUS.INPROGRESS;
    },
    profileUpdateFailed: (state) => {
      state.profileStatus = SERVICE_STATUS.FAILED;
    },
    profileUpdateSucceded: (state) => {
      state.profileStatus = SERVICE_STATUS.SUCCESS;
    },
    getUpdatedAuthProfileSucceded: (
      state,
      action: PayloadAction<UserDetails | null>
    ) => {
      const updatedUserDetails = { ...state.userDetails, ...action.payload };
      state.profileStatus = SERVICE_STATUS.SUCCESS;
      state.userDetails = updatedUserDetails;
    },
  },
});

export const {
  clearError,
  logout,
  loginFailed,
  loginSucceeded,
  loginInProgress,
  profileUpdateInProgress,
  profileUpdateFailed,
  profileUpdateSucceded,
  getUpdatedAuthProfileSucceded,
} = authSlice.actions;

// The function below is called a thunk and allows us to perform async logic. It
// can be dispatched like a regular action: `dispatch(incrementAsync(10))`. This
// will call the thunk with the `dispatch` function as the first argument. Async
// code can then be executed and other actions can be dispatched
export const login =
  (username: string, password: string, callback: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    dispatch(loginInProgress());
    const response = await AuthService.login(username, password);
    if (!response.status) {
      dispatch(loginFailed(response));
    } else {
      const data = response.data;
      // data.userRole = response.data.roleIds.map(
      //   (obj) => obj && obj.role_name.toLowerCase()
      // );
      // data.roleIds = response.data.roleIds.map((obj) => obj && obj.role_id);
      dispatch(loginSucceeded(data));
      callback();
    }
  };

export const updateProfile =
  (updateDetails: UserDetails, authUserId: number) =>
  async (dispatch: AppDispatch) => {
    dispatch(profileUpdateInProgress());
    const response = await AuthService.updateProfile(updateDetails);
    if (!response.status) {
      dispatch(profileUpdateFailed());
      dispatch(toastNotifyError(response.data[0].msg));
    } else {
      dispatch(profileUpdateSucceded());
      dispatch(getUpdatedAuthProfile(authUserId));
      dispatch(toastNotifySucess(response.message));
    }
  };

export const getUpdatedAuthProfile =
  (authUserId: number) => async (dispatch: AppDispatch) => {
    dispatch(profileUpdateInProgress());
    const response = await AuthService.getAuthUserDetails(authUserId);
    if (!response.status) {
      dispatch(toastNotifyError(response.message));
      dispatch(profileUpdateFailed());
    } else {
      dispatch(getUpdatedAuthProfileSucceded(response.data));
    }
  };

// Other code such as selectors can use the imported `RootState` type
export const selectAuthStatus = (state: RootState) => state.auth.status;

export default authSlice.reducer;
