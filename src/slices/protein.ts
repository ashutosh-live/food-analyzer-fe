import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as GeneService from '../services/protein';

import { SERVICE_STATUS, GridData } from '../utils/types';
import { toastNotifyError } from './toast';

// Define a type for the slice state
interface Protein {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  geneIdsGridData: GridData;
}

// Define the initial state using that type
const initialState: Protein = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  geneIdsGridData: {},
};

export const proteinSlice = createSlice({
  name: 'protein',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    clearError: (state) => {
      state.errorMsg = '';
    },
    geneIdsGridDataSucceeded: (state, action) => {
      state.geneIdsGridData = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    geneIdsGridDataInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.geneIdsGridData = {};
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    geneIdsGridDataFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.geneIdsGridData = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    defaultReportGridData: (state) => {
      state.geneIdsGridData = {};
    },
  },
});

export const {
  clearError,
  geneIdsGridDataInProgress,
  geneIdsGridDataSucceeded,
  geneIdsGridDataFailed,
  defaultReportGridData,
} = proteinSlice.actions;

export const getGeneIdsData =
  (geneId: number | string) => async (dispatch: AppDispatch) => {
    dispatch(geneIdsGridDataInProgress());
    const response = await GeneService.getGeneIds(geneId);
    const tempData: { [k: string]: any } = {};
    tempData.page = 1;
    tempData.totalResultCount = response.data.count;
    tempData.rowList = [];
    if (response.status && response.data && response.data) {
      response.data.count > 0 &&
        response.data.rows.forEach(async (geneId: number) => {
          const data: { [k: string]: any } = {};
          data.geneId = {
            label: geneId.toString(),
            value: geneId,
          };

          tempData.rowList.push({
            id: geneId,
            data: data,
          });
        });
      dispatch(geneIdsGridDataSucceeded(tempData));
    } else {
      dispatch(geneIdsGridDataFailed(response.error));
      dispatch(toastNotifyError(response.error));
    }
  };
const getGeneIdDetails =
  (geneId: number | string) => async (dispatch: AppDispatch) => {
    dispatch(geneIdsGridDataInProgress());
    const response = await GeneService.getGeneIds(geneId);
    const tempData: { [k: string]: any } = {};
    tempData.page = 1;
    tempData.totalResultCount = response.data.count;
    tempData.rowList = [];
    if (response.status && response.data && response.data) {
      response.data.count > 0 &&
        response.data.rows.forEach(async (geneId: number) => {
          const data: { [k: string]: any } = {};
          data.geneId = {
            label: geneId.toString(),
            value: geneId,
          };

          tempData.rowList.push({
            id: geneId,
            data: data,
          });
        });
      dispatch(geneIdsGridDataSucceeded(tempData));
    } else {
      dispatch(geneIdsGridDataFailed(response.error));
      dispatch(toastNotifyError(response.error));
    }
  };

export default proteinSlice.reducer;
