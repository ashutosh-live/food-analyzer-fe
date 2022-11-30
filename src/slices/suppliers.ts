import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as suppliersService from '../services/suppliers';

import {
  SERVICE_STATUS,
  LookUp,
} from '../utils/types';

// Define a type for the slice state
interface SupplierDetail {
  suppliers: LookUp[];
  errorMsg: string;
  successMsg: string;
  status: SERVICE_STATUS;

}

// Define the initial state using that type
const initialState: SupplierDetail = {
  status: SERVICE_STATUS.IDLE,
  suppliers: [],
  errorMsg:'',
  successMsg:''
};

export const suppliersSlice = createSlice({
  name: 'suppliers',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    clearError: (state) => {
      state.errorMsg = '';
      state.status = SERVICE_STATUS.IDLE;
    },
    inProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    succeeded: (state, action: PayloadAction<string>) => {
      state.errorMsg = '';
      state.successMsg = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    failed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.successMsg = '';
      state.status = SERVICE_STATUS.FAILED;
    },
    // LookUp for suppliers
    getSuppliersFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    getSuppliersSucceeded: (state, action: PayloadAction<[]>) => {
      const supplierLookUpValues: Array<any> = action.payload;
      supplierLookUpValues.length > 0 &&
        supplierLookUpValues.unshift({
          value: 0,
          label: 'Select...',
          suppliers: [],
        });
      state.errorMsg = '';
      state.suppliers = supplierLookUpValues;
      state.status = SERVICE_STATUS.SUCCESS;
    },
  },
});
export const {
  clearError,
  inProgress,
  succeeded,
  failed,
  getSuppliersFailed,
  getSuppliersSucceeded
} = suppliersSlice.actions;

// Get Suppliers
export const getSuppliers =
  () => async (dispatch: AppDispatch) => {
    const response = await suppliersService.getSuppliers();
    if (!response.status) {
      dispatch(getSuppliersFailed(response.message));
    } else {
      dispatch(getSuppliersSucceeded(response.data));
    }
  };


export default suppliersSlice.reducer;
