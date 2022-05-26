import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as PlantDetailService from '../services/plantDetail';

import { SERVICE_STATUS } from '../utils/types';

interface PlantData {
  id: number;
  commonName: string;
  family: string;
  edibleRating: string;
  use: string;
  edibleParts: string;
  plantLocation: string;
  plantPart: string;
  scientificName: string;
  foodGroup: string;
  remarks: string;
  comments: string;
  sourceDatabase: string;
  sourceDatabase_id: number;
  status: number;
  species: string;
  genus: string;
  createdAt: number;
  createdBy: number;
  updatedAt: number;
  updatedBy: number;
}

// Define a type for the slice state
interface PlantDetail {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  plantsData: Partial<PlantData>;
}

// Define the initial state using that type
const initialState: PlantDetail = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  plantsData: {},
};

export const plantDetailSlice = createSlice({
  name: 'plantDetail',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    clearError: (state) => {
      state.errorMsg = '';
    },
    // Use the PayloadAction type to declare the contents of `action.payload`
    getPlantDataFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.plantsData = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    getPlantDataSucceeded: (state, action) => {
      state.plantsData = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getPlantDataInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.plantsData = {};
      state.status = SERVICE_STATUS.INPROGRESS;
    },
  },
});
export const {
  clearError,
  getPlantDataFailed,
  getPlantDataSucceeded,
  getPlantDataInProgress,
} = plantDetailSlice.actions;

export const getPlantData =
  (plantId: number) => async (dispatch: AppDispatch) => {
    console.log(plantId);
    dispatch(getPlantDataInProgress());
    const response = await PlantDetailService.getPlantDetail(plantId);
    console.log('I am here');
    console.log(response.data);
    if (!response.status) {
      dispatch(getPlantDataFailed(response.message));
    } else {
      dispatch(getPlantDataSucceeded(response.data));
    }
  };

export default plantDetailSlice.reducer;
