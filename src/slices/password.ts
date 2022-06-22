import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { RootState, AppDispatch } from '../store';
import * as PasswordService from '../services/password';

import { SERVICE_STATUS } from '../utils/types';
import { notifyError, toastNotifySucess } from './toast';

interface PasswordError {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}
// Define a type for the slice state
interface ProfileInfo {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  email: string;
  passwordErrors: PasswordError | null;
}
// Define the initial state using that type
const initialState: ProfileInfo = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  email: '',
  passwordErrors: null,
};

export const passwordSlice = createSlice({
  name: 'password',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    clearError: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.passwordErrors = null;
    },
    passwordInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    forgotPasswordSuccess: (state, action: PayloadAction<string>) => {
      state.successMsg = '';
      state.errorMsg = '';
      state.email = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    forgotPasswordFailed: (state, action: PayloadAction<string>) => {
      state.successMsg = action.payload;
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    resetPasswordSuccess: (state, action: PayloadAction<string>) => {
      state.successMsg = action.payload;
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
    },
    resetPasswordFailed: (state, action: PayloadAction<string>) => {
      state.successMsg = action.payload || '';
      state.errorMsg = action.payload || '';
      state.status = SERVICE_STATUS.FAILED;
    },
    // Use the PayloadAction type to declare the contents of `action.payload`
    changePasswordFailed: (state, action: PayloadAction<PasswordError>) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.passwordErrors = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    changePasswordSucceeded: (state, action: PayloadAction<string>) => {
      state.errorMsg = '';
      state.successMsg = action.payload;
      state.passwordErrors = null;
      state.status = SERVICE_STATUS.SUCCESS;
    },
  },
});

export const {
  clearError,
  passwordInProgress,
  forgotPasswordSuccess,
  forgotPasswordFailed,
  resetPasswordFailed,
  resetPasswordSuccess,
  changePasswordFailed,
  changePasswordSucceeded,
} = passwordSlice.actions;

// The function below is called a thunk and allows us to perform async logic. It
// can be dispatched like a regular action: `dispatch(incrementAsync(10))`. This
// will call the thunk with the `dispatch` function as the first argument. Async
// code can then be executed and other actions can be dispatched

export const changePassword =
  (password: object) => async (dispatch: AppDispatch) => {
    dispatch(passwordInProgress());
    const response = await PasswordService.changePassword(password);
    if (!response.status && response.data) {
      const changePasswordErrors = {
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      };
      response.data.forEach((errorMsg) => {
        changePasswordErrors[errorMsg.param] = errorMsg.msg;
        dispatch(notifyError(errorMsg.msg));
      });
      dispatch(changePasswordFailed(changePasswordErrors));
    } else {
      dispatch(changePasswordSucceeded(response.message));
      dispatch(toastNotifySucess(response.message));
    }
  };

export const forgotPassword =
  (email: string, callback: VoidFunction) => async (dispatch: AppDispatch) => {
    dispatch(passwordInProgress());
    const response = await PasswordService.forgotPassword(email);
    if (!response.status) {
      dispatch(forgotPasswordFailed(response.message));
    } else {
      dispatch(forgotPasswordSuccess(email));
      callback();
    }
  };

export const resetPassword =
  (resetDetails: object, callback: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    dispatch(passwordInProgress());
    const response = await PasswordService.resetPassword(resetDetails);
    if (!response.status) {
      dispatch(resetPasswordFailed(response.message));
    } else {
      dispatch(resetPasswordSuccess(response.message));
      callback();
    }
  };

export const selectProfileStatus = (state: RootState) => state.password.status;

export default passwordSlice.reducer;
