import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as ReportService from '../services/report';

import { SERVICE_STATUS, LookUp, ReportTypeFilter } from '../utils/types';

// Define a type for the slice state
interface Report {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  reportTypeLookUp: LookUp[];
}

// Define the initial state using that type
const initialState: Report = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  reportTypeLookUp: [],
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
      state.status = SERVICE_STATUS.FAILED;
    },
    reportTypeLookUpSucceeded: (state, action: PayloadAction<LookUp[]>) => {
      const reportTypeLookUp = action.payload;
      reportTypeLookUp.length > 0 &&
        reportTypeLookUp.unshift({ value: 0, label: 'Select...' });
      state.reportTypeLookUp = reportTypeLookUp;
      state.status = SERVICE_STATUS.SUCCESS;
    },
  },
});

export const { clearError, reportTypeLookUpFailed, reportTypeLookUpSucceeded } =
  reportSlice.actions;

export const getReportTypeLookUp = () => async (dispatch: AppDispatch) => {
  const response = await ReportService.getReportTypes();
  if (!response.status) {
    dispatch(reportTypeLookUpFailed(response.message));
  } else {
    dispatch(reportTypeLookUpSucceeded(response.data));
  }
};
export const runReport =
  (reportReportTypeFilter: ReportTypeFilter) =>
  async (dispatch: AppDispatch) => {
    const response = await ReportService.getReportGridData(
      reportReportTypeFilter
    );
    if (!response.status) {
      dispatch(reportTypeLookUpFailed(response.message));
    } else {
      console.log(response.data);
      //dispatch(reportTypeLookUpSucceeded(response.data));
    }
  };
export default reportSlice.reducer;
