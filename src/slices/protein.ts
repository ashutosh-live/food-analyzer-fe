import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as GeneService from '../services/gene';

import { SERVICE_STATUS, ProteinGridData } from '../utils/types';
import { toastNotifyError } from './toast';

// Define a type for the slice state

interface Protein {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  proteinIdsGridData: ProteinGridData;
}
// Define the initial state using that type
const initialState: Protein = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  proteinIdsGridData: {},
};

export const proteinSlice = createSlice({
  name: 'gene',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    clearError: (state) => {
      state.errorMsg = '';
    },
    proteinIdsGridDataSucceeded: (state, action) => {
      state.proteinIdsGridData = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    proteinIdsGridDataInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.proteinIdsGridData = {};
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    proteinIdsGridDataFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.proteinIdsGridData = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    defaultReportGridData: (state) => {
      state.proteinIdsGridData = {};
    },
    getProteinDetailsInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.status = SERVICE_STATUS.INPROGRESS;
    },
  },
});

export const {
  clearError,
  proteinIdsGridDataInProgress,
  proteinIdsGridDataSucceeded,
  proteinIdsGridDataFailed,
  defaultReportGridData,
  getProteinDetailsInProgress,
} = proteinSlice.actions;

export const initialiseProteinIdsGridData =
  () => async (dispatch: AppDispatch) => {
    dispatch(defaultReportGridData());
  };

  export const getProteinIdsData =
  (searchString: string) => async (dispatch: AppDispatch) => {
    dispatch(proteinIdsGridDataInProgress());
    const response = await GeneService.getProteinIds(searchString);
    const tempData: { [k: string]: any } = {};
    tempData.page = 1;
    tempData.totalResultCount = response.data.count;
    tempData.rowList = [];
    if (response.status && response.data && response.data) {
      tempData.rowList = response.data.rows;        
      dispatch(proteinIdsGridDataSucceeded(tempData));
    } else {
      dispatch(proteinIdsGridDataFailed(response.error));
      dispatch(toastNotifyError(response.error));
    }
  };


export default proteinSlice.reducer;
