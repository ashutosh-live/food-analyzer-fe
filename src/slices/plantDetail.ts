import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as PlantDetailService from '../services/plantDetail';

import { SERVICE_STATUS, PlantData, PlantFunctionality } from '../utils/types';
import { toastNotifySucess, toastNotifyError } from './toast';

import { PhysicoChemical } from '../utils/plantProperties';

// Define a type for the slice state
interface PlantDetail {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  plantsData: Partial<PlantData>;
  plantFunctionalities: PlantFunctionality[];
  plantFunctionalitiesLookup: [];
  physicoChemicalProps: Partial<PhysicoChemical>;
}

// Define the initial state using that type
const initialState: PlantDetail = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  plantsData: {},
  plantFunctionalities: [],
  plantFunctionalitiesLookup: [],
  physicoChemicalProps: {},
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
      action: PayloadAction<PlantFunctionality[]>
    ) => {
      state.plantFunctionalities = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getfunctionalitiesLookUpSucceeded: (state, action: PayloadAction<[]>) => {
      state.plantFunctionalitiesLookup = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    updatePlantDataSucceeded: (state) => {
      state.status = SERVICE_STATUS.SUCCESS;
    },
    uploadPlantImagesFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    uploadPlantImagesSucceeded: (state, action: PayloadAction<string>) => {
      state.plantsData.plantsImages = [
        ...state.plantsData.plantsImages,
        ...action.payload.data,
      ];
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getPhysicoChemicalFailedProps: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    getPhysicoChemicalSuccessProps: (state, action: PhysicoChemical) => {
      state.physicoChemicalProps = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    deletPlantImagesSucceeded: (state) => {
      state.status = SERVICE_STATUS.SUCCESS;
    },
    deletPlantImagesFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    defaultPlantImageSucceeded: (state) => {
      state.status = SERVICE_STATUS.SUCCESS;
    },
    defaultPlantImageFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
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
  getfunctionalitiesLookUpSucceeded,
  updatePlantDataSucceeded,
  uploadPlantImagesFailed,
  uploadPlantImagesSucceeded,
  getPhysicoChemicalSuccessProps,
  getPhysicoChemicalFailedProps,
  deletPlantImagesSucceeded,
  deletPlantImagesFailed,
  defaultPlantImageSucceeded,
  defaultPlantImageFailed,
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
    const response = await PlantDetailService.getPlantFunctionalities(plantId);
    if (!response.status) {
      dispatch(getFunctionalitiesFailed(response.message));
    } else {
      dispatch(getFunctionalitiesSucceeded(response.data));
    }
  };

export const savePlantData =
  (plantData: PlantData, plantId: number) => async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.savePlantDetail(
      plantData,
      plantId
    );
    if (!response.status) {
      dispatch(getPlantDataFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(updatePlantDataSucceeded());
      dispatch(toastNotifySucess(response.message));
    }
  };

export const savePlantImages =
  (uploadPlantImages: FormData, plantId: number) =>
  async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.savePlantImages(
      uploadPlantImages,
      plantId
    );
    if (!response.status) {
      dispatch(uploadPlantImagesFailed(response.message));
    } else {
      dispatch(uploadPlantImagesSucceeded(response));
      dispatch(toastNotifySucess(response.message));
    }
  };

export const getLookUp = () => async (dispatch: AppDispatch) => {
  const response = await PlantDetailService.getLookUp();
  if (!response.status) {
    dispatch(uploadPlantImagesFailed(response.message));
  } else {
    dispatch(getfunctionalitiesLookUpSucceeded(response.data));
  }
};

export const savePlantFuncationlity =
  (
    functionalityFormData: PlantFunctionality,
    plantId: number,
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    functionalityFormData.plantId = plantId;
    const response = await PlantDetailService.savePlantFunctionality(
      functionalityFormData
    );
    if (!response.status) {
      dispatch(getPlantDataFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(updatePlantDataSucceeded());
      callback();
      dispatch(toastNotifySucess(response.message));
    }
  };

export const updatePlantFuncationlity =
  (
    functionalityFormData: PlantFunctionality,
    plantFunctionalityId: number,
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.updatePlantFunctionality(
      functionalityFormData,
      plantFunctionalityId
    );
    if (!response.status) {
      dispatch(getPlantDataFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(updatePlantDataSucceeded(response.message));
      callback();
      dispatch(toastNotifySucess(response.message));
    }
  };
export const getPhysicoChemicalProps =
  (plantId: number, plantPartId: number) => async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.getPhysicoChemicalProps(
      plantId,
      plantPartId
    );
    if (!response.status) {
      dispatch(getPhysicoChemicalFailedProps(response.message));
    } else {
      dispatch(getPhysicoChemicalSuccessProps(response.data));
    }
  };

export const deletePlantImage =
  (imageId: number, callback: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.deletePlantImage(imageId);
    if (!response.status) {
      dispatch(deletPlantImagesFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(deletPlantImagesSucceeded());
      callback();
      dispatch(toastNotifySucess(response.message));
    }
  };

export const setDefaultPlantImage =
  (plantId: number, imageId: number) => async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.setDefaultPlantImage(
      plantId,
      imageId
    );
    console.log(response);
    if (!response.status) {
      dispatch(defaultPlantImageFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(defaultPlantImageSucceeded());
      dispatch(toastNotifySucess(response.message));
    }
  };
export default plantDetailSlice.reducer;
