import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as LinkPreparationService from '../services/linkPreparation';

import { GridData, GridFilterOptionsMap, SERVICE_STATUS } from '../utils/types';
import { setLeftMenu } from './additiveDetail';

// Define a type for the slice state
interface LinkPreparation {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  preparationsFilterOptions: GridFilterOptionsMap;
  preparationsGridData: GridData;
}

// Define the initial state using that type
const initialState: LinkPreparation = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  preparationsFilterOptions: {},
  preparationsGridData: {},
};

export const linkPreparationSlice = createSlice({
  name: 'linkPreparation',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    clearError: (state) => {
      state.errorMsg = '';
    },
    // Use the PayloadAction type to declare the contents of `action.payload`
    preparationsFilterOptionsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.preparationsFilterOptions = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    preparationsGridDataFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.preparationsGridData = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    preparationsFilterOptionsSucceeded: (state, action) => {
      state.preparationsFilterOptions = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    preparationsGridDataSucceeded: (state, action) => {
      state.preparationsGridData = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    preparationsFilterOptionsInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.preparationsFilterOptions = {};
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    preparationsGridDataInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.status = SERVICE_STATUS.INPROGRESS;
    },
  },
});

export const {
  clearError,
  preparationsFilterOptionsFailed,
  preparationsFilterOptionsSucceeded,
  preparationsFilterOptionsInProgress,
  preparationsGridDataFailed,
  preparationsGridDataSucceeded,
  preparationsGridDataInProgress,
} = linkPreparationSlice.actions;

export const getFilters = () => async (dispatch: AppDispatch) => {
  dispatch(preparationsGridDataInProgress());
  const response = await LinkPreparationService.preparationsFilterOptions();
  if (!response.status || !response.data.filterOptionsMap) {
    dispatch(preparationsFilterOptionsFailed(response.message));
  } else {
    dispatch(
      preparationsFilterOptionsSucceeded(response.data.filterOptionsMap)
    );
  }
};

export const getGridData = (filters) => async (dispatch: AppDispatch) => {
  dispatch(preparationsGridDataInProgress());
  const response = await LinkPreparationService.preparationsGridData(filters);
  if (!response.status) {
    dispatch(preparationsGridDataFailed(response.message));
  } else {
    console.log(response.data);
    dispatch(preparationsGridDataSucceeded(response.data));
    dispatch(setLeftMenu('additive-details'));
  }
};

export default linkPreparationSlice.reducer;
