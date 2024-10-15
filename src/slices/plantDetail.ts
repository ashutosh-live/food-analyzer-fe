import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as PlantDetailService from '../services/plantDetail';

import * as LabSampleValidationService from '../services/labSampleValidationService';

import {
  SERVICE_STATUS,
  PlantData,
  PlantFunctionality,
  PlantExtraction,
  ImageData,
  GridData,
  LookUp,
  PlantPartLookUp,
  AddLabSampleType,
  UpdateLabSampleType,
} from '../utils/types';
import { toastNotifySucess, toastNotifyError } from './toast';
import {
  PLANT_FORM_EXCLUDE_IDS,
  PLANT_PART_EXCLUDE_IDS,
} from '../utils/constants';
import { VoidFunctionComponent } from 'react';

// Define a type for the slice state
interface PlantDetail {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  plantsData: Partial<PlantData>;
  plantsImages: ImageData[];
  plantName: string;
  plantCurrentStatus: number;
  plantFunctionalities: GridData;
  plantFunctionalitiesLookup: LookUp[];
  plantExtractions: GridData;
  labSamples: GridData;
  plantPartsLookUp: PlantPartLookUp[];
  plantSubPartsLookUp: LookUp[];
  plantFormsLookUp: LookUp[];
  labSamplesLookUp: LookUp[];
  sourceLookup: LookUp[];
  plantProps: {
    [key: string]: object;
  };
  plantLog: GridData;
  updatePropertyStatus: SERVICE_STATUS;
  bulkUploadData: [];
  isOriginal: string;
  activeLeftMenu: string;
  latestSampleId: string;
  geoAreaLookUp: LookUp[];
  sampleSheetPath: string;
  sampleSheet: string;
}

// Define the initial state using that type
const initialState: PlantDetail = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  plantsData: {},
  plantsImages: [],
  plantName: '',
  plantCurrentStatus: 0,
  plantFunctionalities: {},
  plantExtractions: {},
  labSamples: {},
  plantFunctionalitiesLookup: [],
  plantPartsLookUp: [],
  plantSubPartsLookUp: [],
  plantFormsLookUp: [],
  labSamplesLookUp: [],
  sourceLookup: [],
  plantProps: {},
  plantLog: {},
  updatePropertyStatus: SERVICE_STATUS.IDLE,
  bulkUploadData: [],
  isOriginal: '',
  activeLeftMenu: 'plant-details',
  latestSampleId: '',
  geoAreaLookUp: [],
  sampleSheetPath: '',
  sampleSheet: '',
};

export const plantDetailSlice = createSlice({
  name: 'plantDetail',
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
    // Use the PayloadAction type to declare the contents of `action.payload`
    getPlantDataFailed: (state, action) => {
      state.errorMsg = action.payload.errorMsg;
      state.plantsData = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    getPlantDataSucceeded: (state, action) => {
      state.plantsData = action.payload;
      state.plantLog = {};
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getPlantImagesFailed: (state, action) => {
      state.errorMsg = action.payload.errorMsg;
      state.plantsImages = [];
      state.status = SERVICE_STATUS.FAILED;
    },
    getPlantImagesSucceeded: (state, action) => {
      state.plantsImages = action.payload;
      state.plantLog = {};
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getPlantNameSucceeded: (state, action) => {
      state.plantName = action.payload.commonName;
      state.plantCurrentStatus = action.payload.currentStatus;
      state.isOriginal = action.payload.isOriginal;
      state.plantsData = action.payload;
      state.plantLog = {};
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getPlantDataInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.plantsData = {};
      state.plantLog = {};
      state.plantFunctionalities = {};
      state.plantExtractions = {};
      state.plantName = '';
      state.plantCurrentStatus = 0;
      state.plantLog = {};
      state.isOriginal = '';
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    //plant data update
    updatePlantDataFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    updatePlantDataSucceeded: (state, action) => {
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
      state.plantsData.commonName = action.payload.plantData.commonName;
      state.plantsData.comment = action.payload.plantData.comment;
      state.plantsData.edibleParts = action.payload.plantData.edibleParts;
      state.plantsData.edibleUse = action.payload.plantData.edibleUse;
      state.plantsData.family = action.payload.plantData.family;
      state.plantsData.scientificName = action.payload.plantData.scientificName;
      state.plantsData.remarks = action.payload.plantData.remarks;
      if (state.plantName != action.payload.plantName) {
        state.plantName = action.payload.plantName;
      }
    },
    // Get plant functionalities
    getFunctionalitiesFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.plantFunctionalities = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    getFunctionalitiesSucceeded: (state, action: PayloadAction<GridData>) => {
      state.errorMsg = '';
      state.plantFunctionalities = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    // Save Plant Functionality
    savePlantFuncationlityFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    savePlantFuncationlitySucceeded: (state) => {
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
    },
    // Update Plant Functionality
    updatePlantFunctionalityFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    updatePlantFunctionalitySucceeded: (state) => {
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
    },
    // LookUp for functionalities
    getfunctionalitiesLookUpFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    getfunctionalitiesLookUpSucceeded: (state, action: PayloadAction<[]>) => {
      const lookUpValues: LookUp[] = action.payload;
      lookUpValues.length > 0 &&
        lookUpValues.unshift({ value: 0, label: 'Select...' });
      state.errorMsg = '';
      state.plantFunctionalitiesLookup = lookUpValues;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    // LookUp for plant parts
    getPlantPartsLookUpFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
      state.plantPartsLookUp = [];
    },
    getPlantPartsLookUpSucceeded: (state, action: PayloadAction<[]>) => {
      const lookUpValues: PlantPartLookUp[] = action.payload;
      lookUpValues.length > 0 &&
        lookUpValues.unshift({
          value: 0,
          label: 'Select...',
          forms: [],
          subParts: [],
        });
      state.errorMsg = '';
      state.plantPartsLookUp = lookUpValues;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    //LookUp for Plant Sub Parts
    getPlantSubPartsLookUpFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
      state.plantSubPartsLookUp = [];
    },
    getPlantSubPartsLookUpSucceeded: (state, action: PayloadAction<[]>) => {
      const lookUpValues: LookUp[] = action.payload;
      lookUpValues.length > 0 &&
        lookUpValues.unshift({
          value: 0,
          label: 'Select...',
        });
      state.errorMsg = '';
      state.plantSubPartsLookUp = lookUpValues;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    // LookUp for source
    getSourceLookUpFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    getSourceLookUpSucceeded: (state, action: PayloadAction<[]>) => {
      const lookUpValues: LookUp[] = action.payload;
      lookUpValues.length > 0 &&
        lookUpValues.unshift({ value: 0, label: 'Select...' });
      state.errorMsg = '';
      state.sourceLookup = lookUpValues;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    // LookUp Plant Form
    getPlantFormsLookUpFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    getPlantFormsLookUpSucceeded: (state, action: PayloadAction<[]>) => {
      state.errorMsg = '';
      state.plantFormsLookUp = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    //upload plant images
    uploadPlantImagesFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    uploadPlantImagesSucceeded: (state, action: PayloadAction<[string]>) => {
      state.plantsImages = [...state.plantsImages, ...action.payload];
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
    },
    //delete plant image
    deletePlantImagesSucceeded: (state, action: PayloadAction<number>) => {
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
      state.plantsImages = state.plantsImages.filter(
        ({ imageId }) => action.payload !== imageId
      );
    },
    deletePlantImagesFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    //plant default image
    setDefaultImageFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    setDefaultImageSucceeded: (state, action: PayloadAction<ImageData[]>) => {
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
      state.plantsImages = action.payload;
    },
    // Get Plant Properties
    updatePlantPropertySucceeded: (state) => {
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
      state.updatePropertyStatus = SERVICE_STATUS.SUCCESS;
    },
    updatePlantPropertyFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    // Get Plant Extractions
    getPlantExtractionsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.plantExtractions = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    getPlantExtractionsSucceeded: (state, action: PayloadAction<GridData>) => {
      state.errorMsg = '';
      state.plantExtractions = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    // Update Plant Extraction
    updatePlantExtractionFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    updatePlantExtractionSucceeded: (state, action: PayloadAction<string>) => {
      state.errorMsg = '';
      state.successMsg = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    //plant status
    updatePlantStatusFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    updatePlantStatusSucceeded: (state, action) => {
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
      state.plantCurrentStatus = action.payload.currentStatus;
    },
    //plant properties
    updatePlantPropertyInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.status = SERVICE_STATUS.INPROGRESS;
      state.updatePropertyStatus = SERVICE_STATUS.INPROGRESS;
    },
    getPropsValueFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    getPropsValueSucceeded: (state, action) => {
      state.errorMsg = '';
      state.plantProps = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
      state.updatePropertyStatus = SERVICE_STATUS.IDLE;
    },
    getPlantActivityLogsFailed: (state, action) => {
      state.errorMsg = action.payload;
      state.plantLog = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    getPlantActivityLogsSucceeded: (state, action) => {
      state.errorMsg = '';
      state.plantLog = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    updateReworkPendingFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    updateReworkPendingSucceeded: (state, action) => {
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
      state.plantCurrentStatus = action.payload.currentStatus;
    },
    bulkUploadPlantFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    bulkUploadPlantSucceeded: (state) => {
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
    },
    // Get Lab Samples
    getlabSamplesFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.labSamples = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    getLabSamplesSucceeded: (state, action: PayloadAction<GridData>) => {
      state.errorMsg = '';
      state.labSamples = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    //plant original/duplicate
    updatePlantIsOriginalFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    updatePlantIsOriginalSucceeded: (state, action) => {
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
      state.isOriginal = action.payload.isOriginal;
    },
    setPlantLeftMenu: (state, action) => {
      state.activeLeftMenu = action.payload;
    },
    // Get Lab Sample ID
    getLabSampleIdFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.latestSampleId = '';
      state.status = SERVICE_STATUS.FAILED;
    },
    getLabSampleIdSucceeded: (state, action) => {
      state.errorMsg = '';
      state.latestSampleId = action.payload.sampleNo;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    // LookUp Plant Form
    getLabSamplesLookUpFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    getLabSamplesLookUpSucceeded: (state, action: PayloadAction<[]>) => {
      state.errorMsg = '';
      state.labSamplesLookUp = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getGeoAreaLookUpFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getGeoAreaLookUpSucceeded: (state, action: PayloadAction<[]>) => {
      state.geoAreaLookUp = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    //upload plant images
    uploadSampleSheetFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    uploadSampleSheetSucceeded: (state, action) => {
      state.errorMsg = '';
      state.sampleSheet = action.payload.sampleSheet;
      state.sampleSheetPath = action.payload.sampleSheetPath;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getLabSampleSheet: (state, action) => {
      state.errorMsg = '';
      state.sampleSheet = action.payload.sampleSheet;
      state.sampleSheetPath = action.payload.sampleSheetPath;
    },
  },
});
export const {
  clearError,
  inProgress,
  succeeded,
  failed,
  updatePlantIsOriginalFailed,
  updatePlantIsOriginalSucceeded,
  getPlantExtractionsFailed,
  getPlantExtractionsSucceeded,
  getPlantFormsLookUpFailed,
  getPlantFormsLookUpSucceeded,
  getPlantDataFailed,
  getPlantDataSucceeded,
  getPlantImagesFailed,
  getPlantImagesSucceeded,
  getPlantDataInProgress,
  getFunctionalitiesFailed,
  getFunctionalitiesSucceeded,
  getfunctionalitiesLookUpFailed,
  getfunctionalitiesLookUpSucceeded,
  updatePlantDataFailed,
  updatePlantDataSucceeded,
  uploadPlantImagesFailed,
  uploadPlantImagesSucceeded,
  getPropsValueSucceeded,
  getPropsValueFailed,
  deletePlantImagesSucceeded,
  deletePlantImagesFailed,
  updatePlantPropertySucceeded,
  updatePlantPropertyFailed,
  getPlantPartsLookUpFailed,
  getPlantPartsLookUpSucceeded,
  getPlantSubPartsLookUpSucceeded,
  getPlantSubPartsLookUpFailed,
  getSourceLookUpFailed,
  getSourceLookUpSucceeded,
  setDefaultImageFailed,
  setDefaultImageSucceeded,
  updatePlantPropertyInProgress,
  savePlantFuncationlityFailed,
  savePlantFuncationlitySucceeded,
  updatePlantExtractionFailed,
  updatePlantExtractionSucceeded,
  updatePlantFunctionalityFailed,
  updatePlantFunctionalitySucceeded,
  updatePlantStatusFailed,
  updatePlantStatusSucceeded,
  getPlantActivityLogsFailed,
  getPlantActivityLogsSucceeded,
  getPlantNameSucceeded,
  updateReworkPendingFailed,
  updateReworkPendingSucceeded,
  bulkUploadPlantFailed,
  bulkUploadPlantSucceeded,
  getlabSamplesFailed,
  getLabSamplesSucceeded,
  setPlantLeftMenu,
  getLabSampleIdFailed,
  getLabSampleIdSucceeded,
  getLabSamplesLookUpFailed,
  getLabSamplesLookUpSucceeded,
  getGeoAreaLookUpFailed,
  getGeoAreaLookUpSucceeded,
  uploadSampleSheetFailed,
  uploadSampleSheetSucceeded,
  getLabSampleSheet,
} = plantDetailSlice.actions;

export const savePlantExtraction =
  (
    extractionFormData: PlantExtraction,
    plantId: number,
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    extractionFormData.plantId = plantId;
    const response = await PlantDetailService.savePlantExtraction(
      extractionFormData
    );
    if (!response.status) {
      dispatch(failed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(succeeded(response.message));
      callback();
      dispatch(toastNotifySucess(response.message));
    }
  };

export const getPlantFormsLookUp = () => async (dispatch: AppDispatch) => {
  const response = await PlantDetailService.getPlantFormsLookUp();
  if (!response.status) {
    dispatch(getPlantFormsLookUpFailed(response.message));
  } else {
    const filterdData = response.data.filter(
      (Obj) => !PLANT_FORM_EXCLUDE_IDS.includes(Obj.value)
    );
    dispatch(getPlantFormsLookUpSucceeded(filterdData));
  }
};

export const getPlantData =
  (plantId: number, callback: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    dispatch(getPlantDataInProgress());
    const response = await PlantDetailService.getPlantDetail(plantId);
    if (!response.status) {
      dispatch(
        getPlantDataFailed({ errorMsg: response.code, data: response.message })
      );
    } else {
      const updatedImages = response.data.plantsImages?.map(
        (plantImage: any) => ({
          ...plantImage,
          imageId: plantImage.plantImageId,
        })
      );
      response.data.plantsImages = updatedImages;
      //updating plant Images seprately, so plant state remains same no data lost
      dispatch(getPlantImagesSucceeded(response.data.plantsImages));
      dispatch(getPlantDataSucceeded(response.data));
      dispatch(getPlantNameSucceeded(response.data));
      callback();
    }
  };
export const getPlantName =
  (plantId: number, callback: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    dispatch(getPlantDataInProgress());
    const response = await PlantDetailService.getPlantDetail(plantId);
    if (!response.status) {
      dispatch(
        getPlantDataFailed({ errorMsg: response.code, data: response.message })
      );
    } else {
      dispatch(getPlantNameSucceeded(response.data));
      callback();
    }
  };

// Get Plant Extractions
export const getPlantExtractions =
  (plantId: number) => async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.getPlantExtractions(plantId);
    if (!response.status) {
      dispatch(getPlantExtractionsFailed(response.message));
    } else {
      dispatch(getPlantExtractionsSucceeded(response.data));
    }
  };

// Get Plant Functionalties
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
    dispatch(inProgress());
    const response = await PlantDetailService.savePlantDetail(
      plantData,
      plantId
    );
    if (!response.status) {
      dispatch(updatePlantDataFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(
        updatePlantDataSucceeded({
          plantName: plantData.commonName,
          plantData: plantData,
        })
      );
      //callback();
    }
  };

export const savePlantImages =
  (uploadPlantImages: FormData, plantId: number, callback: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.savePlantImages(
      uploadPlantImages,
      plantId
    );
    if (!response.status) {
      dispatch(uploadPlantImagesFailed(response.message));
    } else {
      // TODO: After node change, this should be removed
      const updatedImages = response.data?.map((plantImage: any) => ({
        ...plantImage,
        imageId: plantImage.plantImageId,
      }));

      dispatch(uploadPlantImagesSucceeded(updatedImages));
      dispatch(toastNotifySucess(response.message));
    }
    callback && callback();
  };

export const getLookUp = () => async (dispatch: AppDispatch) => {
  const response = await PlantDetailService.getLookUp();
  if (!response.status) {
    dispatch(getfunctionalitiesLookUpFailed(response.message));
  } else {
    dispatch(getfunctionalitiesLookUpSucceeded(response.data));
  }
};
export const getPlantPartsLookUp = () => async (dispatch: AppDispatch) => {
  const response = await PlantDetailService.getPlantPartsLookUp();
  if (!response.status) {
    dispatch(getPlantPartsLookUpFailed(response.message));
  } else {
    const filterdData = response.data.filter(
      (Obj: LookUp) => !PLANT_PART_EXCLUDE_IDS.includes(+Obj.value)
    );
    dispatch(getPlantPartsLookUpSucceeded(filterdData));
  }
};

export const getPlantSubPartsLookUp = () => async (dispatch: AppDispatch) => {
  const response = await PlantDetailService.getPlantSubPartsLookUp();
  if (!response.status) {
    dispatch(getPlantSubPartsLookUpFailed(response.message));
  } else {
    // const filterdData = response.data.filter(
    //   (Obj: LookUp) => !PLANT_PART_EXCLUDE_IDS.includes(+Obj.value)
    // );
    dispatch(getPlantSubPartsLookUpSucceeded(response.data));
  }
};

export const getSourceLookUp = () => async (dispatch: AppDispatch) => {
  const response = await PlantDetailService.getSourceLookUp();
  if (!response.status) {
    dispatch(getSourceLookUpFailed(response.message));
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
    dispatch(inProgress());
    functionalityFormData.plantId = plantId;
    const response = await PlantDetailService.savePlantFunctionality(
      functionalityFormData
    );
    if (!response.status) {
      dispatch(savePlantFuncationlityFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(savePlantFuncationlitySucceeded());
      callback();
      dispatch(toastNotifySucess(response.message));
    }
  };

export const updatePlantExtraction =
  (
    extractionFormData: PlantExtraction,
    plantExtractionId: number,
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response = await PlantDetailService.updatePlantExtraction(
      extractionFormData,
      plantExtractionId
    );
    if (!response.status) {
      dispatch(updatePlantExtractionFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(succeeded(response.message));
      dispatch(updatePlantExtractionSucceeded(response.message));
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
    dispatch(inProgress());
    if (!functionalityFormData.source) {
      functionalityFormData.source = 0;
    }
    const response = await PlantDetailService.updatePlantFunctionality(
      functionalityFormData,
      plantFunctionalityId
    );
    if (!response.status) {
      dispatch(updatePlantFunctionalityFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      //dispatch(updatePlantDataSucceeded());
      dispatch(updatePlantFunctionalitySucceeded());
      callback();
      dispatch(toastNotifySucess(response.message));
    }
  };
export const getTabPropsValues =
  (tabId: string, plantId: number, plantExtractionId: number) =>
  async (dispatch: AppDispatch) => {
    const params = {
      physicoChemical: false,
      organoleptic: false,
      nutrional: false,
      toxicology: false,
      sustainability: false,
      ayurveda: false,
    };

    params[tabId as keyof typeof params] = true;

    const response = await PlantDetailService.getPlantProperties(
      plantId,
      plantExtractionId,
      params
    );
    if (!response.status) {
      dispatch(getPropsValueFailed(response.message));
    } else {
      dispatch(getPropsValueSucceeded(response.data));
    }
  };

export const deletePlantImage =
  (imageId: number, callback: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.deletePlantImage(imageId);
    if (!response.status) {
      dispatch(deletePlantImagesFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(deletePlantImagesSucceeded(imageId));
      callback();
      dispatch(toastNotifySucess(response.message));
    }
  };

export const setDefaultPlantImage =
  (
    plantId: number,
    imageId: number,
    updatedSliderImages: ImageData[],
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.setDefaultPlantImage(
      plantId,
      imageId
    );
    if (!response.status) {
      dispatch(setDefaultImageFailed(response.message));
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
    plantExtractionId: number,
    propertyName: string,
    propertyValue: string | number,
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(updatePlantPropertyInProgress());
    if (propertyType === 'sustainability' || propertyType === 'ayurveda') {
      const response =
        await PlantDetailService.updateSustainabilityAyurvedaProp(
          propertyType,
          plantId,
          propertyName,
          propertyValue
        );
      if (!response.status) {
        dispatch(updatePlantPropertyFailed(response.message));
        dispatch(toastNotifyError(response.message, response.data));
      } else {
        dispatch(updatePlantPropertySucceeded());
        callback();
      }
    } else {
      const response = await PlantDetailService.updatePlantProp(
        propertyType,
        plantId,
        plantExtractionId,
        propertyName,
        propertyValue
      );
      if (!response.status) {
        dispatch(updatePlantPropertyFailed(response.message));
        dispatch(toastNotifyError(response.message, response.data));
      } else {
        dispatch(updatePlantPropertySucceeded());
        callback();
      }
    }
  };

export const updatePlantStatus =
  (plantId: number) => async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response = await PlantDetailService.updateStatus(plantId);
    if (!response.status) {
      dispatch(updatePlantStatusFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(updatePlantStatusSucceeded(response.data));
      dispatch(toastNotifySucess(response.message));
    }
  };

// Get Plant Functionalties by Functionality ID
export const getPlantFunctionalitiesByFunctionality =
  (plantId: number, functionality: number) => async (dispatch: AppDispatch) => {
    const response =
      await PlantDetailService.getPlantFunctionalitiesByFunctionalityId(
        plantId,
        functionality
      );
    if (!response.status) {
      dispatch(getFunctionalitiesFailed(response.message));
    } else {
      dispatch(getFunctionalitiesSucceeded(response.data));
    }
  };

// Get Plant Extractions By Plant Part
export const getPlantExtractionsByPlantPart =
  (plantId: number, plantPart: number) => async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.getPlantExtractionsByPlantPart(
      plantId,
      plantPart
    );
    if (!response.status) {
      dispatch(getPlantExtractionsFailed(response.message));
    } else {
      dispatch(getPlantExtractionsSucceeded(response.data));
    }
  };

// Get Plant Activity Logs
export const getPlantActivityLogs =
  (plantId: number) => async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.getPlantActivityLogs(plantId);
    if (!response.status) {
      dispatch(getPlantActivityLogsFailed(response.message));
    } else {
      dispatch(getPlantActivityLogsSucceeded(response.data));
    }
  };

export const updateReworkPending =
  (plantId: number) => async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.updateReworkPending(plantId);
    if (!response.status) {
      dispatch(updateReworkPendingFailed(response.message));
    } else {
      dispatch(updateReworkPendingSucceeded(response.data));
      dispatch(toastNotifySucess(response.message));
    }
  };

export const bulkUploadPlant =
  (file: FormData, callback: VoidFunction) => async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.bulkUploadPlant(file);
    if (!response.status) {
      dispatch(bulkUploadPlantFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      // dispatch(bulkUploadPlantSucceeded(response.data));
      dispatch(toastNotifySucess(response.message));
    }
    callback && callback(response);
  };

export const bulkUploadPlantJson =
  (plantJsonData: any, callback: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.bulkUploadPlantJson(
      plantJsonData
    );
    if (!response.status) {
      dispatch(bulkUploadPlantFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(toastNotifySucess(response.message));
    }
    callback && callback(response);
  };

// Get Plant Extractions
export const getLabSamplesByPlantId =
  (plantId: number) => async (dispatch: AppDispatch) => {
    const response = await LabSampleValidationService.getLabSamplesByPlantId(
      plantId
    );
    if (!response.status) {
      dispatch(getlabSamplesFailed(response.message));
    } else {
      dispatch(getLabSamplesSucceeded(response.data));
    }
  };

export const createLabSample =
  (
    labSampleFormData: AddLabSampleType,
    plantId: number,
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    labSampleFormData.plantId = plantId;
    const response = await LabSampleValidationService.addLabSample(
      labSampleFormData
    );
    if (!response.status) {
      dispatch(failed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(succeeded(response.message));
      callback();
      dispatch(toastNotifySucess(response.message));
    }
  };

export const updateLabSample =
  (
    labSampleFormData: UpdateLabSampleType,
    callback?: (response: any) => void
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response = await LabSampleValidationService.updateLabSample(
      labSampleFormData
    );
    if (!response.status) {
      dispatch(failed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(succeeded(response.message));
      callback && callback(response.data);
      dispatch(toastNotifySucess(response.message));
    }
  };
export const updateIsOriginal =
  (plantId: number, isOriginal: string, scientificName: string | undefined) =>
  async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response = await PlantDetailService.markPlantAsOriginal(
      plantId,
      isOriginal,
      scientificName
    );
    if (!response.status) {
      dispatch(failed(response.message));
      dispatch(updatePlantIsOriginalFailed(response.message));
    } else {
      dispatch(updatePlantIsOriginalSucceeded(response.message));
      dispatch(toastNotifySucess(response.message));
    }
  };

export const setLeftMenu =
  (leftMenu: string) => async (dispatch: AppDispatch) => {
    dispatch(setPlantLeftMenu(leftMenu));
  };

export const getLatestSampleId =
  (callback?: VoidFunction) => async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response = await PlantDetailService.getLatestSuppliersId();
    if (!response.status) {
      dispatch(failed(response.message));
      dispatch(getLabSampleIdFailed(response.message));
    } else {
      dispatch(getLabSampleIdSucceeded(response.data));
      callback && callback();
    }
  };

export const getLabVidationLookUp =
  (plantId: number) => async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.getLabVidationLookUp(plantId);
    if (!response.status) {
      dispatch(getLabSamplesLookUpFailed(response.message));
    } else {
      dispatch(getLabSamplesLookUpSucceeded(response.data));
    }
  };
export const getGeoAreaLookUp = () => async (dispatch: AppDispatch) => {
  const response = await PlantDetailService.getGeoAreaLookUpValues();
  if (!response.status) {
    dispatch(getGeoAreaLookUpFailed(response.message));
  } else {
    dispatch(getGeoAreaLookUpSucceeded(response.data));
  }
};
export const uploadSampleSheet =
  (labSampleId: number, formData: FormData, callback?: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.saveSampleSheet(
      formData,
      labSampleId
    );
    if (!response.status) {
      dispatch(uploadSampleSheetFailed(response.message));
    } else {
      dispatch(uploadSampleSheetSucceeded(response.data));
      dispatch(toastNotifySucess(response.message));
    }
    callback && callback();
  };
  export const uploadFunctionalitySheet =
  (labSampleId: number, formData: FormData, callback?: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    const response = await PlantDetailService.saveFunctionalitySheet(
      formData,
      labSampleId
    );
    if (!response.status) {
      dispatch(uploadSampleSheetFailed(response.message));
    } else {
      dispatch(uploadSampleSheetSucceeded(response.data));
      dispatch(toastNotifySucess(response.message));
    }
    callback && callback();
  };  
export const setLabSampleSheet =
  (sampleSheet: string, sampleSheetPath: string) =>
  async (dispatch: AppDispatch) => {
    dispatch(
      getLabSampleSheet({
        sampleSheet: sampleSheet,
        sampleSheetPath: sampleSheetPath,
      })
    );
  };
export const updateInventoryDocuments =
  (formData: FormData, labSampleId: number, callback?: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response = await LabSampleValidationService.updateInventoryFiles(
      formData,
      labSampleId
    );
    if (!response.status) {
      dispatch(failed(response.message));
      //dispatch(toastNotifyError(response.message));
    } else {
      dispatch(succeeded(response.message));
      callback && callback();
      //dispatch(toastNotifySucess(response.message));
    }
  };
export default plantDetailSlice.reducer;
