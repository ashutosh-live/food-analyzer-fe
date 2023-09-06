import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as GeneService from '../services/protein';

import { SERVICE_STATUS, GridData } from '../utils/types';
import { toastNotifyError } from './toast';
import { FastaDetails, GeneDetails } from '../utils/gene';

// Define a type for the slice state
interface Protein {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  geneIdsGridData: GridData;
  geneDetails: GeneDetails;
  fastaDetails: FastaDetails;
}

// Define the initial state using that type
const initialState: Protein = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  geneIdsGridData: {},
  geneDetails: {},
  fastaDetails: {},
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
      state.geneDetails = {};
      state.fastaDetails = {};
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
    getGeneDetailsInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.geneDetails = {};
      state.fastaDetails = {};
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    getGeneDetailsSucceeded: (state, action: PayloadAction<GeneDetails>) => {
      state.geneDetails = action.payload;
      state.fastaDetails = {};
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    getGeneDetailsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.geneDetails = {};
      state.fastaDetails = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    getFastaDetailsInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.fastaDetails = {};
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    getFastsDetailsSucceeded: (state, action: PayloadAction<FastaDetails>) => {
      state.fastaDetails = action.payload;
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    getFastaDetailsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.fastaDetails = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    setInitialGeneIdsGridData: (state) => {

    }
  },
});

export const {
  clearError,
  geneIdsGridDataInProgress,
  geneIdsGridDataSucceeded,
  geneIdsGridDataFailed,
  defaultReportGridData,
  getGeneDetailsInProgress,
  getGeneDetailsSucceeded,
  getGeneDetailsFailed,
  getFastaDetailsInProgress,
  getFastsDetailsSucceeded,
  getFastaDetailsFailed,
} = proteinSlice.actions;

export const initialiseGeneIdsGridData =
  () => async (dispatch: AppDispatch) => {
    dispatch(defaultReportGridData());
  };
export const getGeneIdsData =
  (searchString: string) => async (dispatch: AppDispatch) => {
    dispatch(geneIdsGridDataInProgress());
    const response = await GeneService.getGeneIds(searchString);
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
export const getGeneIdDetails =
  (geneId: number | string) => async (dispatch: AppDispatch) => {
    dispatch(getGeneDetailsInProgress());
    const response = await GeneService.getGeneDetails(geneId);
    if (response.status) {
      dispatch(getGeneDetailsSucceeded(response.data));
    } else {
      dispatch(getGeneDetailsFailed(response.error));
      dispatch(toastNotifyError(response.error));
    }
  };
export const getfastaDetails =
  (nucleotideId: number | string) => async (dispatch: AppDispatch) => {
    dispatch(getFastaDetailsInProgress());
    const response = await GeneService.getfastaData(nucleotideId);
    if (response.status) {
      dispatch(getFastsDetailsSucceeded(response.data));
    } else {
      dispatch(getFastaDetailsFailed(response.error));
      dispatch(toastNotifyError(response.error));
    }
  };

export default proteinSlice.reducer;
