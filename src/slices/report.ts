import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as ReportService from '../services/report';

import {
  SERVICE_STATUS,
  LookUp,
  ReportTypeFilter,
  GridData,
} from '../utils/types';

// Define a type for the slice state
interface Report {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  reportTypeLookUp: LookUp[];
  reportTypeFilters: ReportTypeFilter;
  reportGridData: GridData;
}

// Define the initial state using that type
const initialState: Report = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  reportTypeLookUp: [],
  reportTypeFilters: {
    reportType: '',
    startDate: null,
    endDate: null,
  },
  reportGridData: {},
};

export const reportSlice = createSlice({
  name: 'report',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    clearError: (state) => {
      state.errorMsg = '';
    },
    reportTypeLookUpFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.reportGridData = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    reportTypeLookUpSucceeded: (state, action: PayloadAction<LookUp[]>) => {
      const reportTypeLookUp = action.payload;
      state.reportGridData = {};
      reportTypeLookUp.length > 0 &&
        reportTypeLookUp.unshift({ value: 0, label: 'Select...' });
      state.reportTypeLookUp = reportTypeLookUp;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    reportGridDataSucceeded: (state, action) => {
      state.reportGridData = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    reportGridDataInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.reportGridData = {};
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    reportGridDataFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.reportGridData = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    defaultReportGridData: (state) => {
      state.reportGridData = {};
    },
  },
});

export const {
  clearError,
  reportTypeLookUpFailed,
  reportTypeLookUpSucceeded,
  reportGridDataInProgress,
  reportGridDataSucceeded,
  reportGridDataFailed,
  defaultReportGridData,
} = reportSlice.actions;

export const getReportTypeLookUp = () => async (dispatch: AppDispatch) => {
  const response = await ReportService.getReportTypes();
  if (!response.status) {
    dispatch(reportTypeLookUpFailed(response.message));
  } else {
    dispatch(reportTypeLookUpSucceeded(response.data));
  }
};

export const setReportGridData = () => async (dispatch: AppDispatch) => {
  dispatch(defaultReportGridData());
};

export const runReport =
  (reportReportTypeFilter: ReportTypeFilter) =>
  async (dispatch: AppDispatch) => {
    console.log(reportReportTypeFilter);
    dispatch(reportGridDataInProgress());
    const response = await ReportService.getReportGridData(
      reportReportTypeFilter
    );
    if (!response.status) {
      dispatch(reportGridDataFailed(response.message));
    } else {
      dispatch(reportGridDataSucceeded(response.data));
    }
  };

// export const getGeneIdsData =
//   (geneId: number | string) => async (dispatch: AppDispatch) => {
//     dispatch(reportGridDataInProgress());
//     const response = await ReportService.getGeneIds(geneId);
//     if (!response.status) {
//       console.log(response);
//     } else {
//       console.log(response);
//     }
//   };

export default reportSlice.reducer;
