import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { RootState, AppDispatch } from '../store';
import * as ProfileService from '../services/password';

import { SERVICE_STATUS } from '../utils/types';

interface PasswordError {
    currentPassword: string,
    newPassword: string,
    confirmPassword: string
};
// Define a type for the slice state
interface ProfileInfo {
    status: SERVICE_STATUS;
    errorMsg: string;
    successMsg: string;
    passwordErrors: PasswordError | null;
}
// Define the initial state using that type
const initialState: ProfileInfo = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  passwordErrors: null,
};

export const profileSlice = createSlice({
  name: 'password',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    clearError: (state) => {
        state.errorMsg = '';
    },
    // Use the PayloadAction type to declare the contents of `action.payload`
    changePasswordFailed: (state, action: PayloadAction<any>) => {
        state.errorMsg = action.payload.errorMsg;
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
    changePasswordFailed,
    changePasswordSucceeded,
} = profileSlice.actions;

// The function below is called a thunk and allows us to perform async logic. It
// can be dispatched like a regular action: `dispatch(incrementAsync(10))`. This
// will call the thunk with the `dispatch` function as the first argument. Async
// code can then be executed and other actions can be dispatched
 
export const changePassword =
  (password: object) => async (dispatch: AppDispatch) => {
    const response = await ProfileService.changePassword(password);
    console.log(response);
    if (!response.status) {
        if(response.data){
            let changePasswordErrors = {
                currentPassword: '',
                newPassword: '',
                confirmPassword: ''
            }
            response.data.forEach((errorMsg) => {
                changePasswordErrors[errorMsg.param] = errorMsg.msg;
            });
            dispatch(changePasswordFailed(changePasswordErrors));
        }
      
    } else {
      dispatch(changePasswordSucceeded(response.message));
    }
  };

// Other code such as selectors can use the imported `RootState` type
export const selectProfileStatus = (state: RootState) => state.profile.status;

export default profileSlice.reducer;
