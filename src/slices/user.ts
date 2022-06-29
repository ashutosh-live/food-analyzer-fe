import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as UserService from '../services/user';

import { SERVICE_STATUS, GridData, GridFilterOptionsMap } from '../utils/types';

// Define a type for the slice state
interface UserDashboardDetail {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  usersFilterOptions: GridFilterOptionsMap;
  usersGridData: GridData;
}

// Define the initial state using that type
const initialState: UserDashboardDetail = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  usersFilterOptions: {},
  usersGridData: {},
};

export const userSlice = createSlice({
  name: 'user',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    clearError: (state) => {
      state.errorMsg = '';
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
  },
});

export const {
  clearError,
  usersFilterOptionsFailed,
  usersFilterOptionsSucceeded,
  usersFilterOptionsInProgress,
  usersGridDataFailed,
  usersGridDataSucceeded,
  usersGridDataInProgress,
} = userSlice.actions;

// The function below is called a thunk and allows us to perform async logic. It
// can be dispatched like a regular action: `dispatch(incrementAsync(10))`. This
// will call the thunk with the `dispatch` function as the first argument. Async
// code can then be executed and other actions can be dispatched
export const getUsersFilters = () => async (dispatch: AppDispatch) => {
  dispatch(usersFilterOptionsInProgress());
  const response = await UserService.usersFilterOptions();
  console.log(response.filterOptionsMap, 'I m  true');
  if (!response.status) {
    dispatch(usersFilterOptionsFailed(response.message));
  } else {
    dispatch(usersFilterOptionsSucceeded(response.filterOptionsMap));
  }
};

export const getUsersGridData = (filters) => async (dispatch: AppDispatch) => {
  dispatch(usersGridDataInProgress());
  const response = await UserService.usersGridData(filters);
  console.log(response);
  if (!response.status) {
    dispatch(usersGridDataFailed(response.message));
  } else {
    //console.log(response.data);
    dispatch(usersGridDataSucceeded(response));
  }
};

export default userSlice.reducer;
