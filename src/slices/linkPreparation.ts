import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as LinkPreparationService from '../services/linkPreparation';

import {
  GridData,
  GridFilterOptionsMap,
  LinkedPreparation,
  SERVICE_STATUS,
} from '../utils/types';
import { setLeftMenu, setLinkPreparationId } from './additiveDetail';
import { toastNotifyError, toastNotifySucess } from './toast';

// Define a type for the slice state
interface LinkPreparation {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  preparationsFilterOptions: GridFilterOptionsMap;
  preparationsGridData: GridData;
  linkedPreparation: LinkedPreparation;
}

// Define the initial state using that type
const initialState: LinkPreparation = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  preparationsFilterOptions: {},
  preparationsGridData: {},
  linkedPreparation: {
    preparationId: 0,
    plantName: '',
    plantPart: '',
    plantSubPart: '',
    plantForm: '',
    preparation: '',
    plantId: 0,
    plantImage: '',
  },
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
    saveLinkPreparationFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    saveLinkPreparationSucceeded: (
      state,
      action: PayloadAction<LinkedPreparation>
    ) => {
      state.errorMsg = '';
      state.linkedPreparation = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
      console.log(state.linkedPreparation);
    },
    unlinkPreparationSucceeded: (state) => {
      state.errorMsg = '';
      state.linkedPreparation = {
        preparationId: 0,
        plantName: '',
        plantPart: '',
        plantSubPart: '',
        plantForm: '',
        preparation: '',
        plantImage: '',
      };
      state.status = SERVICE_STATUS.SUCCESS;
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
  saveLinkPreparationSucceeded,
  saveLinkPreparationFailed,
  unlinkPreparationSucceeded,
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
    dispatch(preparationsGridDataSucceeded(response.data));
    dispatch(setLeftMenu('additive-details'));
  }
};

export const savePreparationLink =
  (
    additiveId: number | string,
    selectedPreparation: LinkedPreparation,
    callback?: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(preparationsGridDataInProgress());
    console.log('--->', selectedPreparation);
    const response = await LinkPreparationService.saveLinkPreparation(
      +additiveId,
      +selectedPreparation.preparationId
    );
    if (!response.status) {
      dispatch(saveLinkPreparationFailed(response.message));
      dispatch(toastNotifyError(response.message, response.data));
    } else {
      dispatch(saveLinkPreparationSucceeded(selectedPreparation));
      dispatch(setLinkPreparationId(+selectedPreparation.preparationId));
      dispatch(toastNotifySucess(response.message));
      callback && callback();
    }
  };

export const unlinkAdditivePreparation =
  (
    additiveId: number | string,
    linkPreparationId: number,
    callback?: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(preparationsGridDataInProgress());
    const response = await LinkPreparationService.unlinkPreparation(
      +additiveId,
      +linkPreparationId
    );
    if (response.status) {
      dispatch(unlinkPreparationSucceeded());
      dispatch(setLinkPreparationId(0));
      dispatch(toastNotifySucess(response.message));
      callback && callback();
    }
  };
export const getLinkPrepartionDetails =
  (linkPreparationId: number) => async (dispatch: AppDispatch) => {
    dispatch(preparationsGridDataInProgress());
    const response = await LinkPreparationService.getLinkPrepartionData(
      +linkPreparationId
    );
    if (!response.status) {
      dispatch(saveLinkPreparationFailed(response.message));
    } else {
      dispatch(saveLinkPreparationSucceeded(response.data));
    }
  };
export default linkPreparationSlice.reducer;
