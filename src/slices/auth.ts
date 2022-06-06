import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { RootState, AppDispatch } from '../store';
import * as AuthService from '../services/auth';

import { SERVICE_STATUS } from '../utils/types';
import { notifyError, notifySuccess } from './toast';

interface UserDetails {
  email: string;
  firstName: string;
  lastName: string;
  id: number;
  phone: number | string;
  address: string;
  avatar: string;
  roleIds: number[];
  token: string;
}

// Define a type for the slice state
interface AuthState {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  userDetails: UserDetails | null;
}

// Define the initial state using that type
const initialState: AuthState = {
  status: SERVICE_STATUS.FAILED,
  errorMsg: '',
  successMsg: '',
  userDetails: null,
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
    loginFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.userDetails = null;
      state.status = SERVICE_STATUS.FAILED;
    },
    loginSucceeded: (state, action: PayloadAction<UserDetails | null>) => {
      state.userDetails = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    loginInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.userDetails = null;
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    forgotPasswordResult: (state, action: PayloadAction<string>) => {
      state.successMsg = action.payload || '';
      state.errorMsg = action.payload || '';
      state.status = SERVICE_STATUS.FAILED;
    },
    profileUpdateFailed: (state, action: PayloadAction<string>) => {
      // state.errorMsg = action.payload;
      // state.userDetails = null;
      // state.status = SERVICE_STATUS.FAILED;
    },
    profileUpdateSucceeded: (
      state,
      action: PayloadAction<UserDetails | null>
    ) => {
      const prevState = JSON.parse(JSON.stringify(state.userDetails));
      const user = action.payload;
      const updatedUserDetails = {
        ...prevState,
        firstName: user?.firstName || prevState.firstName,
        lastName: user?.lastName || prevState.lastName,
        phone: user?.phone || prevState.phone,
        address: user?.address || prevState.address,
        avatar: user?.avatar || prevState.avatar,
      };

      state.userDetails = updatedUserDetails;
      state.status = SERVICE_STATUS.SUCCESS;
    },
  },
});

export const {
  clearError,
  logout,
  loginFailed,
  loginSucceeded,
  loginInProgress,
  forgotPasswordResult,
  profileUpdateSucceeded,
  profileUpdateFailed,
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
      dispatch(loginFailed(response.message));
    } else {
      dispatch(loginSucceeded(response.data));
      callback();
    }
  };

export const forgotPassword =
  (email: string) => async (dispatch: AppDispatch) => {
    dispatch(loginInProgress());
    const response = await AuthService.forgotPassword(email);
    if (!response.status) {
      dispatch(loginFailed(response.message));
    } else {
      // dispatch(forgotPasswordResult(response));
    }
  };

export const updateProfile =
  (updateDetails: UserDetails) => async (dispatch: AppDispatch) => {
    const response = await AuthService.updateProfile(updateDetails);
    if (!response.status) {
      dispatch(profileUpdateFailed(response.message));
      dispatch(notifyError(response.data[0].msg));
    } else {
      dispatch(profileUpdateSucceeded(updateDetails));
      dispatch(notifySuccess(response.message));
    }
  };

// Other code such as selectors can use the imported `RootState` type
export const selectAuthStatus = (state: RootState) => state.auth.status;

export default authSlice.reducer;
