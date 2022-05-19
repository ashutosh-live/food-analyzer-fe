import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as AdditiveService from '../services/additive';

import { SERVICE_STATUS } from '../utils/constants';

export interface TaskScoreDetail {
  statusId: number;
  statusName: string;
  count: number;
  percentage: string | number;
}

// Define a type for the slice state
interface AdditiveDashboardDetail {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  taskScoreList: TaskScoreDetail[];
}

// Define the initial state using that type
const initialState: AdditiveDashboardDetail = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  taskScoreList: [],
};

export const additiveSlice = createSlice({
  name: 'additive',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    clearError: (state) => {
      state.errorMsg = '';
    },
    // Use the PayloadAction type to declare the contents of `action.payload`
    additiveScoreFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.taskScoreList = [];
      state.status = SERVICE_STATUS.FAILED;
    },
    additiveScoreSucceeded: (
      state,
      action: PayloadAction<TaskScoreDetail[]>
    ) => {
      state.taskScoreList = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    additiveScoreInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.taskScoreList = [];
      state.status = SERVICE_STATUS.INPROGRESS;
    },
  },
});

export const {
  clearError,
  additiveScoreFailed,
  additiveScoreSucceeded,
  additiveScoreInProgress,
} = additiveSlice.actions;

// The function below is called a thunk and allows us to perform async logic. It
// can be dispatched like a regular action: `dispatch(incrementAsync(10))`. This
// will call the thunk with the `dispatch` function as the first argument. Async
// code can then be executed and other actions can be dispatched
export const getAdditiveScoreList = () => async (dispatch: AppDispatch) => {
  dispatch(additiveScoreInProgress());
  const response = await AdditiveService.additiveDashboardCount();
  if (!response.status) {
    dispatch(additiveScoreFailed(response.message));
  } else {
    dispatch(additiveScoreSucceeded(response.data));
  }
};

export default additiveSlice.reducer;
