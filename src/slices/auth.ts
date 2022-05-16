import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { RootState, AppDispatch } from '../store';
import * as AuthService from '../services/auth';

export enum AUTH_STATUS {
  SUCCESS,
  FAILED,
  INPROGRESS,
}

interface UserDetails {
  email: string;
  firstName: string;
  lastName: string;
  id: number;
  roleIds: number[];
  token: string;
}

// Define a type for the slice state
interface AuthState {
  status: AUTH_STATUS;
  userDetails: UserDetails | null;
  errorMsg: string;
  successMsg: string;
}

// Define the initial state using that type
const initialState: AuthState = {
  status: AUTH_STATUS.FAILED,
  userDetails: null,
  errorMsg: '',
  successMsg: '',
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
      state.status = AUTH_STATUS.FAILED;
    },
    loginSucceeded: (state, action: PayloadAction<UserDetails | null>) => {
      state.userDetails = action.payload;
      state.status = AUTH_STATUS.SUCCESS;
    },
    serviceInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.userDetails = null;
      state.status = AUTH_STATUS.INPROGRESS;
    },
    forgotPasswordResult: (
      state,
      action: PayloadAction<Partial<AuthState>>
    ) => {
      state.successMsg = action.payload.successMsg || '';
      state.errorMsg = action.payload.errorMsg || '';
      state.status = AUTH_STATUS.FAILED;
    },
  },
});

export const {
  clearError,
  logout,
  loginFailed,
  loginSucceeded,
  serviceInProgress,
  forgotPasswordResult,
} = authSlice.actions;

// The function below is called a thunk and allows us to perform async logic. It
// can be dispatched like a regular action: `dispatch(incrementAsync(10))`. This
// will call the thunk with the `dispatch` function as the first argument. Async
// code can then be executed and other actions can be dispatched
export const login =
  (username: string, password: string, callback: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    dispatch(serviceInProgress());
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
    dispatch(serviceInProgress());
    const response = await AuthService.forgotPassword(email);
    dispatch(forgotPasswordResult(response));
  };

// Other code such as selectors can use the imported `RootState` type
export const selectAuthStatus = (state: RootState) => state.auth.status;

export default authSlice.reducer;
