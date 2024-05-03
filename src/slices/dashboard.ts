import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as DashboardService from '../services/dashboard';

import {
  GridData,
  GridFilterOptionsMap,
  SERVICE_STATUS,
  TaskScoreDetail,
  LookUp
} from '../utils/types';
import { setLeftMenu } from './additiveDetail';

// Define a type for the slice state
interface VectorDashboard {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  taskScoreList: TaskScoreDetail[];
  additivesFilterOptions: GridFilterOptionsMap;
  vectorGridData: GridData;
  microbStrainGridData: GridData;
  stagesLookUp: LookUp[];
  assignedToLookUp: LookUp[];
}

// Define the initial state using that type
const initialState: VectorDashboard = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  taskScoreList: [],
  additivesFilterOptions: {},
  vectorGridData: {},
  microbStrainGridData: {},
  stagesLookUp: [],
  assignedToLookUp: [],
};

export const dashboardSlice = createSlice({
  name: 'additiveAssignment',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    clearError: (state) => {
      state.errorMsg = '';
    },
    inProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    // Use the PayloadAction type to declare the contents of `action.payload`
    additivesFilterOptionsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.additivesFilterOptions = {};
      state.status = SERVICE_STATUS.FAILED;
    },

    stagesFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    stagesSucceeded: (state, action: PayloadAction<[]>) => {
      state.stagesLookUp = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    additiveScoreSucceeded: (
      state,
      action: PayloadAction<TaskScoreDetail[]>
    ) => {
      state.taskScoreList = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    additivesFilterOptionsSucceeded: (state, action) => {
      state.additivesFilterOptions = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },

    additivesFilterOptionsInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.additivesFilterOptions = {};
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    vectorGridDataFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.vectorGridData = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    vectorGridDataInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    vectorGridDataSucceeded: (state, action) => {
      state.vectorGridData = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    microbialStrainGridDataFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.microbStrainGridData = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    microbialStrainDataInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    microbialStrainGridDataSucceeded: (state, action) => {
      state.microbStrainGridData = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },    
  },
});

export const {
  clearError,
  inProgress,
  vectorGridDataInProgress,
  vectorGridDataFailed,
  vectorGridDataSucceeded,
  microbialStrainDataInProgress,
  microbialStrainGridDataFailed,
  microbialStrainGridDataSucceeded,  
  stagesFailed,
  stagesSucceeded,
} = dashboardSlice.actions;


  export const getVectorGridData =
  (filters) => async (dispatch: AppDispatch) => {
    dispatch(vectorGridDataInProgress());
    const response = await DashboardService.vectorGridData(filters);
    console.log(response);
    if (!response.status) {
      dispatch(vectorGridDataFailed(response.message));
    } else {
      dispatch(vectorGridDataSucceeded(response.data));
      dispatch(setLeftMenu('additive-details'));
    }
  };
  export const getMicrobialStrainsData =
  (filters) => async (dispatch: AppDispatch) => {
    dispatch(microbialStrainDataInProgress());
    const response = await DashboardService.microbStrainGridData(filters);
    console.log(response);
    if (!response.status) {
      dispatch(microbialStrainGridDataFailed(response.message));
    } else {
      dispatch(microbialStrainGridDataSucceeded(response.data));
      dispatch(setLeftMenu('additive-details'));
    }
  };

export default dashboardSlice.reducer;
