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
  additiveName: string;
  additiveProps: {
    additiveDetail: AdditiveData;
    physicoChemical: object;
    organoleptic: object;
  };
  productCategoryLookUp: LookUp[];
  foodCategoryLookUp: LookUp[];
}

// Define the initial state using that type
const initialState: AdditiveDetail = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  additiveName: '',
  additiveProps: {
    additiveDetail: {
      additiveName: '',
      productCategory: '',
      foodCategory: '',
      functionality: '',
    },
    physicoChemical: {},
    organoleptic: {},
  },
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
    getPropsValueFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    getPropsValueSucceeded: (state, action) => {
      state.additiveProps = action.payload;
      if (state.additiveProps.additiveDetail.additiveName) {
        console.log('I am here');
        state.additiveName = state.additiveProps.additiveDetail.additiveName;
      }
      state.status = SERVICE_STATUS.SUCCESS;
    },
    additivePropertyInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    additivePropertySucceeded: (state) => {
      state.status = SERVICE_STATUS.SUCCESS;
    },
    additivePropertyFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
  },
});
export const {
  clearError,
  inProgress,
  succeeded,
  failed,
  getProductCategoryLookUpFailed,
  getProductCategoryLookUpSucceeded,
  getFoodCategoryLookUpFailed,
  getFoodCategoryLookUpSucceeded,
  getPropsValueSucceeded,
  getPropsValueFailed,
  additivePropertyInProgress,
  additivePropertySucceeded,
  additivePropertyFailed,
} = additiveDetailSlice.actions;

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
export const getTabPropsValues =
  (tabId: string, additiveId: number) => async (dispatch: AppDispatch) => {
    const params = {
      additiveDetail: false,
      physicoChemical: false,
      organoleptic: false,
    };

    if (tabId === 'physicoChemical') {
      params.physicoChemical = true;
    }
    if (tabId === 'organoleptic') {
      params.organoleptic = true;
    }
    if (tabId === 'additiveDetail') {
      params.additiveDetail = true;
    }
    const response = await AdditiveDetailService.getAdditiveProperties(
      additiveId,
      params
    );
    if (!response.status) {
      dispatch(getPropsValueFailed(response.message));
    } else {
      dispatch(getPropsValueSucceeded(response.data));
    }
  };

export const updateAdditiveProperty =
  (
    propertyType: string,
    additiveId: number,
    propertyName: string,
    propertyValue: string,
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(additivePropertyInProgress());
    const response = await AdditiveDetailService.updateAdditiveProp(
      propertyType,
      additiveId,
      propertyName,
      propertyValue
    );
    if (!response.status) {
      dispatch(additivePropertyFailed(response.message));
    } else {
      dispatch(additivePropertySucceeded());
      callback();
    }
  };

export default additiveDetailSlice.reducer;
