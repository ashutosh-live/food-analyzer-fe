import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as AdditiveDetailService from '../services/additiveDetail';

import { AdditiveData, LookUp, SERVICE_STATUS } from '../utils/types';

//import { PhysicoChemical } from '../utils/plantProperties';

// Define a type for the slice state
interface AdditiveDetail {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  additivesData: Partial<AdditiveData>;
  additiveProps: object;
  productCategoryLookUp: LookUp[];
  foodCategoryLookUp: LookUp[];
}

// Define the initial state using that type
const initialState: AdditiveDetail = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  additivesData: {},
  additiveProps: {},
  productCategoryLookUp: [],
  foodCategoryLookUp: [],
};

export const additiveDetailSlice = createSlice({
  name: 'additiveDetail',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    clearError: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.status = SERVICE_STATUS.IDLE;
    },
    inProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    succeeded: (state, action: PayloadAction<string>) => {
      state.successMsg = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    failed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    // Use the PayloadAction type to declare the contents of `action.payload`
    getAdditiveDataFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.additivesData = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    getAdditiveDataSucceeded: (state, action) => {
      state.additivesData = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getAdditiveDataInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.additivesData = {};
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    getProductCategoryLookUpFailed: (state, action: PayloadAction<[]>) => {
      state.productCategoryLookUp = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getProductCategoryLookUpSucceeded: (state, action: PayloadAction<[]>) => {
      state.productCategoryLookUp = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getFoodCategoryLookUpFailed: (state, action: PayloadAction<[]>) => {
      state.foodCategoryLookUp = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getFoodCategoryLookUpSucceeded: (state, action: PayloadAction<[]>) => {
      state.foodCategoryLookUp = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
  },
});
export const {
  clearError,
  inProgress,
  succeeded,
  failed,
  getAdditiveDataFailed,
  getAdditiveDataSucceeded,
  getAdditiveDataInProgress,
  getProductCategoryLookUpFailed,
  getProductCategoryLookUpSucceeded,
  getFoodCategoryLookUpFailed,
  getFoodCategoryLookUpSucceeded,
} = additiveDetailSlice.actions;

export const getAdditiveData =
  (additiveId: number) => async (dispatch: AppDispatch) => {
    const response = await AdditiveDetailService.getAdditiveDetail(additiveId);
    if (!response.status) {
      dispatch(getAdditiveDataFailed(response.message));
    } else {
      dispatch(getAdditiveDataSucceeded(response.data));
    }
  };

export const getProductCategoriesLookUp =
  () => async (dispatch: AppDispatch) => {
    const response = await AdditiveDetailService.getProductCategoriesLookUp();
    if (!response.status) {
      dispatch(getProductCategoryLookUpFailed(response.message));
    } else {
      dispatch(getProductCategoryLookUpSucceeded(response.data));
    }
  };

export const getFoodCategoriesLookUp = () => async (dispatch: AppDispatch) => {
  const response = await AdditiveDetailService.getFoodCategoriesLookUp();
  if (!response.status) {
    dispatch(getFoodCategoryLookUpFailed(response.message));
  } else {
    dispatch(getFoodCategoryLookUpSucceeded(response.data));
  }
};
export default additiveDetailSlice.reducer;
