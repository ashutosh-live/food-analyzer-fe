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

interface PlantFunctionlity {
  functionality: number;
  explanation: string;
  bioActiveComponent: string;
  plantPart: number;
  source: number;
  sourceLink: string;
  comment: string;
}

// Define a type for the slice state
interface PlantDetail {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  plantsData: Partial<PlantData>;
  plantFunctionalities: PlantFunctionlity[];
}

// Define the initial state using that type
const initialState: PlantDetail = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  plantsData: {},
  plantFunctionalities: [],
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
    getFunctionalitiesFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.plantFunctionalities = [];
      state.status = SERVICE_STATUS.FAILED;
    },
    getFunctionalitiesSucceeded: (
      state,
      action: PayloadAction<PlantFunctionlity[]>
    ) => {
      state.plantFunctionalities = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
  },
});
export const {
  clearError,
  getPlantDataFailed,
  getPlantDataSucceeded,
  getPlantDataInProgress,
  getFunctionalitiesFailed,
  getFunctionalitiesSucceeded,
} = plantDetailSlice.actions;

export const getPlantData =
  (plantId: number) => async (dispatch: AppDispatch) => {
    dispatch(getPlantDataInProgress());
    const response = await PlantDetailService.getPlantDetail(plantId);
    if (!response.status) {
      dispatch(getPlantDataFailed(response.message));
    } else {
      dispatch(getPlantDataSucceeded(response.data));
    }
  };

export const getPlantFunctionalities =
  (plantId: number) => async (dispatch: AppDispatch) => {
    console.log(plantId);
    const response = await PlantDetailService.getPlantFunctionalities(plantId);
    console.log('I am here');
    console.log(response.data);
    if (!response.status) {
      dispatch(getFunctionalitiesFailed(response.message));
    } else {
      dispatch(getFunctionalitiesSucceeded(response.data));
    }
  };

export const savePlantData =
  (plantData: PlantData) => async (dispatch: AppDispatch) => {
    await PlantDetailService.savePlantDetail(plantData);
  };

export default plantDetailSlice.reducer;
