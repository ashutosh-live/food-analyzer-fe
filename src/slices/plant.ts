import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as PlantService from '../services/plant';

import { SERVICE_STATUS } from '../utils/constants';

export interface TaskScoreDetail {
  plantStatusId: number;
  plantStatusName: string;
  count: number;
  percentage: number;
}

// Define a type for the slice state
interface PlantDashboardDetail {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  taskScoreList: TaskScoreDetail[];
}

// Define the initial state using that type
const initialState: PlantDashboardDetail = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  taskScoreList: [],
};

export const plantSlice = createSlice({
  name: 'plant',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    clearError: (state) => {
      state.errorMsg = '';
    },
    // Use the PayloadAction type to declare the contents of `action.payload`
    plantScoreFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.taskScoreList = [];
      state.status = SERVICE_STATUS.FAILED;
    },
    plantScoreSucceeded: (state, action: PayloadAction<TaskScoreDetail[]>) => {
      state.taskScoreList = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    plantScoreInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.taskScoreList = [];
      state.status = SERVICE_STATUS.INPROGRESS;
    },
  },
});

export const {
  clearError,
  plantScoreFailed,
  plantScoreSucceeded,
  plantScoreInProgress,
} = plantSlice.actions;

// The function below is called a thunk and allows us to perform async logic. It
// can be dispatched like a regular action: `dispatch(incrementAsync(10))`. This
// will call the thunk with the `dispatch` function as the first argument. Async
// code can then be executed and other actions can be dispatched
export const getPlantScoreList = () => async (dispatch: AppDispatch) => {
  dispatch(plantScoreInProgress());
  const response = await PlantService.plantDashboardCount();
  if (!response.status) {
    dispatch(plantScoreFailed(response.message));
  } else {
    dispatch(plantScoreSucceeded(response.data));
  }
};

export default plantSlice.reducer;
