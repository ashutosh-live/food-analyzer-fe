import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as PlantDetailService from '../services/plantDetail';

import {
  SERVICE_STATUS,
  PlantData,
  PlantFunctionality,
  PlantImage,
} from '../utils/types';
import { toastNotifySucess, toastNotifyError } from './toast';

//import { PhysicoChemical } from '../utils/plantProperties';

// Define a type for the slice state
interface PlantDetail {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  plantsData: Partial<PlantData>;
  plantFunctionalities: PlantFunctionality[];
  plantFunctionalitiesLookup: [];
  plantPartsLookUp: [];
  sourceLookup: [];
  plantProps: object;
}

// Define the initial state using that type
const initialState: PlantDetail = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  plantsData: {},
  plantFunctionalities: [],
  plantFunctionalitiesLookup: [],
  plantPartsLookUp: [],
  sourceLookup: [],
  plantProps: {},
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
    getPlantPartsLookUpSucceeded: (state, action: PayloadAction<[]>) => {
      state.plantPartsLookUp = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getSourceLookUpSucceeded: (state, action: PayloadAction<[]>) => {
      state.sourceLookup = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    updatePlantDataSucceeded: (state) => {
      state.status = SERVICE_STATUS.SUCCESS;
    },
    uploadPlantImagesFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    uploadPlantImagesSucceeded: (state, action: PayloadAction<[string]>) => {
      state.plantsData.plantsImages = [
        ...state.plantsData.plantsImages,
        ...action.payload,
      ];
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getPropsValueFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    getPropsValueSucceeded: (state, action) => {
      state.plantProps = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    deletPlantImagesSucceeded: (state, action: PayloadAction<number>) => {
      state.status = SERVICE_STATUS.SUCCESS;
      state.plantsData.plantsImages = state.plantsData.plantsImages.filter(
        ({ plantImageId }) => action.payload !== plantImageId
      );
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
    plantPropertySucceeded: (state) => {
      state.status = SERVICE_STATUS.SUCCESS;
    },
    plantPropertyFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    setDefaultImageSucceeded: (state, action: PayloadAction<PlantImage[]>) => {
      state.status = SERVICE_STATUS.SUCCESS;
      state.plantsData.plantsImages = action.payload;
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
  getPropsValueSucceeded,
  getPropsValueFailed,
  deletPlantImagesSucceeded,
  deletPlantImagesFailed,
  defaultPlantImageSucceeded,
  defaultPlantImageFailed,
  plantPropertySucceeded,
  plantPropertyFailed,
  getPlantPartsLookUpSucceeded,
  getSourceLookUpSucceeded,
  setDefaultImageSucceeded,
} = plantDetailSlice.actions;

export const getPlantData =
  (plantId: number) => async (dispatch: AppDispatch) => {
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
      dispatch(uploadPlantImagesSucceeded(response.data));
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
export const getPlantPartsLookUp = () => async (dispatch: AppDispatch) => {
  const response = await PlantDetailService.getPlantPartsLookUp();
  if (!response.status) {
    dispatch(uploadPlantImagesFailed(response.message));
  } else {
    dispatch(getPlantPartsLookUpSucceeded(response.data));
  }
};
export const getSourceLookUp = () => async (dispatch: AppDispatch) => {
  const response = await PlantDetailService.getSourceLookUp();
  if (!response.status) {
    dispatch(uploadPlantImagesFailed(response.message));
  } else {
    dispatch(getSourceLookUpSucceeded(response.data));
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
export const getTabPropsValues =
  (tabId: string, plantId: number, plantPartId: number) =>
  async (dispatch: AppDispatch) => {
    console.log('I am in slice');
    console.log(tabId);
    if (tabId === 'physicoChemical') {
      const response = await PlantDetailService.getPhysicoChemicalProps(
        plantId,
        plantPartId
      );
      console.log(response);
      if (!response.status) {
        dispatch(getPropsValueFailed(response.message));
      } else {
        dispatch(getPropsValueSucceeded(response.data));
      }
    }
    if (tabId === 'organoleptic') {
      const response = await PlantDetailService.getOrganolepticProps(
        plantId,
        plantPartId
      );
      if (!response.status) {
        dispatch(getPropsValueFailed(response.message));
      } else {
        dispatch(getPropsValueSucceeded(response.data));
      }
    }
    if (tabId === 'nutrional') {
      const response = await PlantDetailService.getNutrionalProps(
        plantId,
        plantPartId
      );
      if (!response.status) {
        dispatch(getPropsValueFailed(response.message));
      } else {
        dispatch(getPropsValueSucceeded(response.data));
      }
    }
    if (tabId === 'toxicology') {
      const response = await PlantDetailService.getToxicologyProps(
        plantId,
        plantPartId
      );
      if (!response.status) {
        dispatch(getPropsValueFailed(response.message));
      } else {
        dispatch(getPropsValueSucceeded(response.data));
      }
    }
    if (tabId === 'sustainability') {
      const response = await PlantDetailService.getSustainabilityProps(
        plantId,
        plantPartId
      );
      if (!response.status) {
        dispatch(getPropsValueFailed(response.message));
      } else {
        dispatch(getPropsValueSucceeded(response.data));
      }
    }
    if (tabId === 'ayurveda') {
      const response = await PlantDetailService.getAyurvedaProps(
        plantId,
        plantPartId
      );
      if (!response.status) {
        dispatch(getPropsValueFailed(response.message));
      } else {
        dispatch(getPropsValueSucceeded(response.data));
      }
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
      dispatch(deletPlantImagesSucceeded(imageId));
      callback();
      dispatch(toastNotifySucess(response.message));
    }
  };

export const setDefaultPlantImage =
  (
    plantId: number,
    imageId: number,
    updatedSliderImages: PlantImage[],
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.setDefaultPlantImage(
      plantId,
      imageId
    );
    console.log(response);
    if (!response.status) {
      dispatch(defaultPlantImageFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(setDefaultImageSucceeded(updatedSliderImages));
      callback();
      dispatch(toastNotifySucess(response.message));
    }
  };

export const updatePlantProp =
  (
    propertyType: string,
    plantId: number,
    plantPartId: number,
    propertyName: string,
    propertyValue: string
  ) =>
  async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.updatePlantProp(
      propertyType,
      plantId,
      plantPartId,
      propertyName,
      propertyValue
    );
    console.log(
      JSON.stringify({
        propertyType: propertyType,
        plantId: plantId,
        plantPartId: plantPartId,
        propertyName: propertyName,
        propertyValue: propertyValue,
      })
    );
    if (!response.status) {
      dispatch(plantPropertyFailed(response.message));
    } else {
      dispatch(plantPropertySucceeded());
    }
  };
export default plantDetailSlice.reducer;
