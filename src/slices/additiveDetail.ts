import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as AdditiveDetailService from '../services/additiveDetail';

import {
  AdditiveData,
  AddtiveSynonymData,
  FoodCategoryLookUp,
  GridData,
  GridFilterOptionsMap,
  LookUp,
  ProductCategoryLookUp,
  ReplacementComments,
  ReplacementData,
  ReplacementGroupLog,
  ReplacementTagData,
  SampleSheetData,
  SERVICE_STATUS,
  WorkStatusData,
} from '../utils/types';
import { toastNotifyError, toastNotifySucess } from './toast';

// Define a type for the slice state
interface AdditiveDetail {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  updatePropertyStatus: SERVICE_STATUS;
  updateReplacementGroupPropertyStatus: SERVICE_STATUS;
  additiveName: string;
  additiveFunctionality: number;
  additiveFunctionalityName: string;
  isAnimalBased: number;
  isUltraprocessed: number;
  linkPreparationId: number;
  additiveStatus: number;
  additiveProps: {
    additiveDetail: AdditiveData;
    physicoChemical: object;
    organoleptic: object;
    animalIngredient: {
      description: string;
      animalReferences: string;
      animalOrigin: string;
      additiveUploadSheets: SampleSheetData[];
    };
    animalUseHealth: object;
    ultraIngredient: {
      description: string;
      ultraReferences: string;
      additiveUploadSheets: SampleSheetData[];
    };
    ultraProcessedHealth: object;
    sustainability: object;
    //[key: string]: object;
  };
  replacementGroupProps: object;
  productCategoryLookUp: LookUp[];
  foodCategoryLookUp: LookUp[];
  replacementGridData: GridData;
  synonymsGridData: GridData;
  plantExtractions: GridData;
  plantFunctionalities: GridData;
  languagesLookUp: LookUp[];
  additiveLog: GridData;
  replacementSuggestions: GridData;
  replacementGroupGridData: GridData;
  replacementGroupLogData: ReplacementGroupLog;
  replacementGroupLogTags: string[];
  replacementTagData: ReplacementTagData;
  projectSettings: object[];
  activeLeftMenu: string;
  additiveAssignments: GridData;
  replacementFilterOptions: GridFilterOptionsMap;
  additiveAssignmentFilterOptions: GridFilterOptionsMap;
  otherPriorReplacements: GridData;
  replacementCommentsData: ReplacementComments;
}

// Define the initial state using that type
const initialState: AdditiveDetail = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  additiveName: '',
  additiveFunctionality: 0,
  additiveFunctionalityName: '',
  additiveStatus: 0,
  isAnimalBased: 0,
  linkPreparationId: 0,
  isUltraprocessed: 0,
  additiveProps: {
    additiveDetail: <AdditiveData>{},
    physicoChemical: {},
    organoleptic: {},
    animalIngredient: {
      description: '',
      animalReferences: '',
      animalOrigin: '',
      additiveUploadSheets: [],
    },
    animalUseHealth: {},
    ultraIngredient: {
      description: '',
      ultraReferences: '',
      additiveUploadSheets: [],
    },
    ultraProcessedHealth: {},
    sustainability: {},
  },
  replacementGroupProps: {},
  productCategoryLookUp: [],
  foodCategoryLookUp: [],
  replacementGridData: {},
  synonymsGridData: {},
  plantExtractions: {},
  plantFunctionalities: {},
  languagesLookUp: [],
  additiveLog: {},
  updatePropertyStatus: SERVICE_STATUS.IDLE,
  updateReplacementGroupPropertyStatus: SERVICE_STATUS.IDLE,
  replacementSuggestions: {},
  replacementGroupGridData: {},
  replacementGroupLogData: <ReplacementGroupLog>{},
  replacementGroupLogTags: [],
  replacementTagData: <ReplacementTagData>{},
  projectSettings: [],
  activeLeftMenu: 'additive-details',
  additiveAssignments: {},
  replacementFilterOptions: {},
  additiveAssignmentFilterOptions: {},
  otherPriorReplacements: {},
  replacementCommentsData: <ReplacementComments>[],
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
    getProductCategoryLookUpFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getProductCategoryLookUpSucceeded: (state, action: PayloadAction<[]>) => {
      state.productCategoryLookUp = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getFoodCategoryLookUpFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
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
      state.additiveName = action.payload.data.additiveName;
      state.additiveFunctionality = action.payload.data.additiveFunctionality;
      state.additiveFunctionalityName =
        action.payload.data.additiveFunctionalityName;
      state.isAnimalBased = action.payload.data.isAnimalBased;
      state.isUltraprocessed = action.payload.data.isUltraprocessed;
      state.linkPreparationId = action.payload.data.linkPreparationId;
      state.additiveProps = action.payload.data;
      state.additiveStatus = action.payload.data.additiveStatus;
      state.status = SERVICE_STATUS.SUCCESS;
      state.additiveLog = {};
      state.updatePropertyStatus = SERVICE_STATUS.IDLE;
    },
    additivePropertyInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.additiveLog = {};
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    additivePropertySucceeded: (state) => {
      state.updatePropertyStatus = SERVICE_STATUS.SUCCESS;
    },
    additivePropertyFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    updatePropertyInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.status = SERVICE_STATUS.INPROGRESS;
      state.updatePropertyStatus = SERVICE_STATUS.INPROGRESS;
    },
    getReplacementsInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    getReplacementsSucceeded: (state, action) => {
      state.replacementGridData = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getReplacementsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.replacementGridData = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    addReplacementsInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    addReplacementsSucceeded: (state) => {
      state.status = SERVICE_STATUS.SUCCESS;
    },
    addReplacementsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    getSynonymsInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    getSynonymsSucceeded: (state, action) => {
      state.synonymsGridData = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getSynonymsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.synonymsGridData = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    // Get Plant Extractions
    getExtractionsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.plantExtractions = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    getExtractionsSucceeded: (state, action: PayloadAction<GridData>) => {
      state.errorMsg = '';
      state.plantExtractions = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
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
      state.plantExtractions = {};
      state.status = SERVICE_STATUS.SUCCESS;
    },
    //plant status
    updateAdditiveStatusFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    updateAdditiveStatusSucceeded: (state, action) => {
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
      state.additiveStatus = action.payload.currentStatus;
    },
    updateReworkAdditiveStatusSucceeded: (state, action) => {
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
      state.additiveStatus = action.payload.currentStatus;
    },
    updateReworkStatusFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    updateReworkStatusSucceeded: (state) => {
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getLanguagesFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    getLanguagesSucceeded: (state, action: PayloadAction<[]>) => {
      state.languagesLookUp = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    // Save Plant Functionality
    saveSynonymsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    saveSynonymsSucceeded: (state) => {
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
    },
    // Update Plant Functionality
    updateSynonymsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    updateSynonymsSucceeded: (state) => {
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getAdditiveActivityLogsFailed: (state, action) => {
      state.errorMsg = action.payload;
      state.additiveLog = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    getAdditiveActivityLogsSucceeded: (state, action) => {
      state.errorMsg = '';
      state.additiveLog = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    bulkUploadAdditiveFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    bulkUploadAdditiveSucceeded: (state) => {
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getReplacementSuggestionsInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    getReplacementSuggestionsSuccess: (state, action) => {
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
      state.replacementSuggestions = action.payload;
    },
    getReplacementSuggestionsFailed: (state, action) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
      state.replacementSuggestions = {};
    },
    getReplacementGroupsInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.replacementGroupGridData = {};
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    getReplacementGroupsSucceeded: (state, action) => {
      state.replacementGroupGridData = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getReplacementGroupsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.replacementGroupGridData = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    //replacement log
    getReplacementGroupLogInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.replacementGroupLogData = <ReplacementGroupLog>{};
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    getReplacementGroupLogSucceeded: (state, action) => {
      state.replacementGroupLogData = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getReplacementGroupLogFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.replacementGroupLogData = <ReplacementGroupLog>{};
      state.status = SERVICE_STATUS.FAILED;
    },
    getReplacementGroupLogTagSucceeded: (state, action) => {
      state.replacementGroupLogTags = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getReplacementGroupLogTagFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.replacementGroupLogTags = [];
      state.status = SERVICE_STATUS.FAILED;
    },
    //replacement tag data
    //replacement log
    getReplacementTagInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.replacementTagData = <ReplacementTagData>{};
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    getReplacementTagSucceeded: (state, action) => {
      state.replacementTagData = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getReplacementTagFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.replacementTagData = <ReplacementTagData>{};
      state.status = SERVICE_STATUS.FAILED;
    },
    //
    getProjectSettingsSucceeded: (state, action) => {
      state.projectSettings = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getProjectSettingsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.projectSettings = [];
      state.status = SERVICE_STATUS.FAILED;
    },
    // Get Replacement Group Properties
    updateReplacementGroupPropertySucceeded: (state) => {
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
      state.updateReplacementGroupPropertyStatus = SERVICE_STATUS.SUCCESS;
    },
    updateReplacementGroupPropertyFailed: (
      state,
      action: PayloadAction<string>
    ) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
      state.updateReplacementGroupPropertyStatus = SERVICE_STATUS.FAILED;
    },
    updateReplacementGroupPropertyInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.status = SERVICE_STATUS.INPROGRESS;
      state.updateReplacementGroupPropertyStatus = SERVICE_STATUS.INPROGRESS;
    },
    getReplacementGroupPropsValueFailed: (
      state,
      action: PayloadAction<string>
    ) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    getReplacementGroupPropsValueSucceeded: (state, action) => {
      state.errorMsg = '';
      state.replacementGroupProps = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
      state.updateReplacementGroupPropertyStatus = SERVICE_STATUS.IDLE;
    },
    setAdditiveLeftMenu: (state, action) => {
      state.activeLeftMenu = action.payload;
    },
    //get additive assignments
    getAdditiveAssignmentsInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.additiveAssignments = {};
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    getAdditiveAssignmentsSucceeded: (state, action) => {
      state.additiveAssignments = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getAdditiveAssignmentsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.additiveAssignments = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    replacementFilterOptionsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.replacementFilterOptions = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    replacementFilterOptionsSucceeded: (state, action) => {
      state.replacementFilterOptions = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    additiveAssignmentFilterOptionsFailed: (
      state,
      action: PayloadAction<string>
    ) => {
      state.errorMsg = action.payload;
      state.additiveAssignmentFilterOptions = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    additiveAssignmentFilterOptionsSucceeded: (state, action) => {
      state.additiveAssignmentFilterOptions = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    //upload sample sheets
    uploadSampleSheetsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    uploadSampleSheetsSucceeded: (
      state,
      action: PayloadAction<{ tabID: string; sampleSheets: SampleSheetData[] }>
    ) => {
      if (action.payload.tabID === 'animal') {
        state.additiveProps.animalIngredient.additiveUploadSheets = [
          ...state.additiveProps.animalIngredient.additiveUploadSheets,
          ...action.payload.sampleSheets,
        ];
      }
      if (action.payload.tabID === 'ultra') {
        state.additiveProps.ultraIngredient.additiveUploadSheets = [
          ...state.additiveProps.ultraIngredient.additiveUploadSheets,
          ...action.payload.sampleSheets,
        ];
      }
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
    },
    //delete sample sheet image
    deleteSampleSheetSucceeded: (
      state,
      action: PayloadAction<{ tabId: string; sampleSheetId: number }>
    ) => {
      if (action.payload.tabId === 'animal') {
        state.additiveProps.animalIngredient.additiveUploadSheets =
          state.additiveProps.animalIngredient.additiveUploadSheets.filter(
            ({ sampleSheetId }) =>
              action.payload.sampleSheetId !== sampleSheetId
          );
      }
      if (action.payload.tabId === 'ultra') {
        state.additiveProps.ultraIngredient.additiveUploadSheets =
          state.additiveProps.ultraIngredient.additiveUploadSheets.filter(
            ({ sampleSheetId }) =>
              action.payload.sampleSheetId !== sampleSheetId
          );
      }
      state.errorMsg = '';
      state.status = SERVICE_STATUS.SUCCESS;
    },
    deleteSampleSheetFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    otherPriorReplacementsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.otherPriorReplacements = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    otherPriorReplacementsSucceeded: (state, action) => {
      state.otherPriorReplacements = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    setLinkPreparationIdSucceeded: (state, action) => {
      state.linkPreparationId = action.payload;
    },
    //comments history
    getReplacementCommentsSucceeded: (
      state,
      action: PayloadAction<ReplacementComments>
    ) => {
      state.replacementCommentsData = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    getReplacementCommentsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.replacementCommentsData = <ReplacementComments>[];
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
  updatePropertyInProgress,
  getReplacementsInProgress,
  getReplacementsSucceeded,
  getReplacementsFailed,
  addReplacementsInProgress,
  addReplacementsSucceeded,
  addReplacementsFailed,
  getSynonymsInProgress,
  getSynonymsFailed,
  getSynonymsSucceeded,
  getExtractionsFailed,
  getExtractionsSucceeded,
  getFunctionalitiesFailed,
  getFunctionalitiesSucceeded,
  updateAdditiveStatusFailed,
  updateAdditiveStatusSucceeded,
  getLanguagesFailed,
  getLanguagesSucceeded,
  saveSynonymsFailed,
  saveSynonymsSucceeded,
  updateSynonymsSucceeded,
  updateSynonymsFailed,
  getAdditiveActivityLogsFailed,
  getAdditiveActivityLogsSucceeded,
  updateReworkAdditiveStatusSucceeded,
  bulkUploadAdditiveFailed,
  bulkUploadAdditiveSucceeded,
  getReplacementSuggestionsInProgress,
  getReplacementSuggestionsSuccess,
  getReplacementSuggestionsFailed,
  getReplacementGroupsInProgress,
  getReplacementGroupsSucceeded,
  getReplacementGroupsFailed,
  getReplacementGroupLogInProgress,
  getReplacementGroupLogSucceeded,
  getReplacementGroupLogFailed,
  getReplacementGroupLogTagSucceeded,
  getReplacementGroupLogTagFailed,
  getReplacementTagInProgress,
  getReplacementTagSucceeded,
  getReplacementTagFailed,
  getProjectSettingsFailed,
  getProjectSettingsSucceeded,
  updateReplacementGroupPropertySucceeded,
  updateReplacementGroupPropertyFailed,
  getReplacementGroupPropsValueFailed,
  getReplacementGroupPropsValueSucceeded,
  updateReplacementGroupPropertyInProgress,
  setAdditiveLeftMenu,
  getAdditiveAssignmentsInProgress,
  getAdditiveAssignmentsSucceeded,
  getAdditiveAssignmentsFailed,
  replacementFilterOptionsFailed,
  replacementFilterOptionsSucceeded,
  additiveAssignmentFilterOptionsFailed,
  additiveAssignmentFilterOptionsSucceeded,
  uploadSampleSheetsFailed,
  uploadSampleSheetsSucceeded,
  deleteSampleSheetSucceeded,
  deleteSampleSheetFailed,
  otherPriorReplacementsFailed,
  otherPriorReplacementsSucceeded,
  setLinkPreparationIdSucceeded,
  getReplacementCommentsFailed,
  getReplacementCommentsSucceeded,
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
      additiveName: false,
      additiveDetail: false,
      physicoChemical: false,
      organoleptic: false,
      animalIngredient: false,
      ultraIngredient: false,
      sustainability: false,
      animalUseHealth: false,
      ultraProcessedHealth: false,
    };
    dispatch(additivePropertyInProgress());
    params[tabId as keyof typeof params] = true;

    const response = await AdditiveDetailService.getAdditiveProperties(
      additiveId,
      params
    );
    if (!response.status) {
      dispatch(getPropsValueFailed(response.message));
    } else {
      dispatch(getPropsValueSucceeded({ data: response.data, tabId }));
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
    dispatch(updatePropertyInProgress());
    const response = await AdditiveDetailService.updateAdditiveProp(
      propertyType,
      additiveId,
      propertyName,
      propertyValue
    );
    if (!response.status) {
      dispatch(additivePropertyFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(additivePropertySucceeded());
      callback();
    }
  };

export const getReplacementGridData =
  (additiveId: number, filters?: object) => async (dispatch: AppDispatch) => {
    dispatch(getReplacementsInProgress());
    const response = await AdditiveDetailService.getReplacements(
      additiveId,
      filters
    );
    if (!response.status) {
      dispatch(getReplacementsFailed(response.message));
    } else {
      dispatch(getReplacementsSucceeded(response.data));
    }
  };

export const addReplacement =
  (
    additiveId: number,
    plantFunctionalityId: number,
    plantExtractionId: number,
    foodCategory: FoodCategoryLookUp[],
    productCategory: ProductCategoryLookUp[],
    comment: string,
    status: number | string,
    replacementType: number | string,
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(addReplacementsInProgress());
    const response = await AdditiveDetailService.addReplacements(
      additiveId,
      plantFunctionalityId,
      plantExtractionId,
      foodCategory,
      productCategory,
      comment,
      status,
      replacementType
    );

    if (!response.status) {
      dispatch(addReplacementsFailed(response.message));
      dispatch(toastNotifyError(response.message, response.data));
    } else {
      dispatch(addReplacementsSucceeded());
      dispatch(toastNotifySucess(response.message));
      callback();
    }
  };
// Get Plant Functionalties by Functionality ID
export const getPlantFunctionalitiesByFunctionality =
  (plantId: number, functionality: number) => async (dispatch: AppDispatch) => {
    const response =
      await AdditiveDetailService.getPlantFunctionalitiesByFunctionalityId(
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
    const response = await AdditiveDetailService.getPlantExtractionsByPlantPart(
      plantId,
      plantPart
    );
    if (!response.status) {
      dispatch(getExtractionsFailed(response.message));
    } else {
      dispatch(getExtractionsSucceeded(response.data));
    }
  };

export const updateAdditiveStatus =
  (additiveId: number) => async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response = await AdditiveDetailService.updateStatus(additiveId);
    if (!response.status) {
      dispatch(updateAdditiveStatusFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(updateAdditiveStatusSucceeded(response.data));
      dispatch(toastNotifySucess(response.message));
    }
  };
export const updateReworkAdditiveStatus =
  (plantId: number) => async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response = await AdditiveDetailService.updateReworkStatus(plantId);
    if (!response.status) {
      dispatch(updateAdditiveStatusFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(updateReworkAdditiveStatusSucceeded(response.data));
      dispatch(toastNotifySucess(response.message));
    }
  };
// Get Plant getSynonyms
export const getLanguagesLookUp = () => async (dispatch: AppDispatch) => {
  const response = await AdditiveDetailService.getLanguageLookUp();
  if (!response.status) {
    dispatch(getLanguagesFailed(response.message));
  } else {
    dispatch(getLanguagesSucceeded(response.data));
  }
};

export const getSynonyms =
  (additiveId: number) => async (dispatch: AppDispatch) => {
    dispatch(getSynonymsInProgress());
    const response = await AdditiveDetailService.getSynonyms(additiveId);
    if (!response.status) {
      dispatch(getSynonymsFailed(response.message));
    } else {
      dispatch(getSynonymsSucceeded(response.data));
    }
  };
export const updateSynonyms =
  (
    synonymFormData: { language: object | number; synonyms: string },
    additiveId: number,
    additiveSynonymId: number,
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const synonymData: AddtiveSynonymData = {
      language: [],
      synonyms: synonymFormData.synonyms,
    };
    if (Array.isArray(synonymFormData.language)) {
      synonymFormData.language.map((rowData: LookUp) => {
        synonymData.language.push(+rowData.value);
      });
    } else {
      synonymData.language.push(+synonymFormData.language);
    }
    const response = await AdditiveDetailService.updateSynonyms(
      synonymData,
      additiveId,
      additiveSynonymId
    );
    if (!response.status) {
      dispatch(updateSynonymsFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(succeeded(response.message));
      dispatch(updateSynonymsSucceeded());
      callback();
      dispatch(toastNotifySucess(response.message));
    }
  };
export const saveSynonyms =
  (
    synonymFormData: { language: object | number; synonyms: string },
    additiveId: number,
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const synonymData: AddtiveSynonymData = {
      language: [],
      synonyms: synonymFormData.synonyms,
    };
    if (Array.isArray(synonymFormData.language)) {
      synonymFormData.language.map((rowData: LookUp) => {
        synonymData.language.push(+rowData.value);
      });
    } else {
      synonymData.language.push(+synonymFormData.language);
    }
    const response = await AdditiveDetailService.saveSynonyms(
      additiveId,
      synonymData
    );
    if (!response.status) {
      dispatch(saveSynonymsFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(updateSynonymsSucceeded());
      callback();
      dispatch(toastNotifySucess(response.message));
    }
  };
// Get Additive Activity Logs
export const getAdditiveActivityLogs =
  (additiveId: number) => async (dispatch: AppDispatch) => {
    const response = await AdditiveDetailService.getAdditiveActivityLogs(
      additiveId
    );
    if (!response.status) {
      dispatch(getAdditiveActivityLogsFailed(response.message));
    } else {
      dispatch(getAdditiveActivityLogsSucceeded(response.data));
    }
  };
export const bulkUploadAdditive =
  (file: FormData, callback: VoidFunction) => async (dispatch: AppDispatch) => {
    const response = await AdditiveDetailService.bulkUploadAdditive(file);
    if (!response.status) {
      dispatch(bulkUploadAdditiveFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(toastNotifySucess(response.message));
    }
    callback && callback(response);
  };

export const bulkUploadAdditiveJson =
  (plantJsonData: any, callback: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    const response = await AdditiveDetailService.bulkUploadAdditiveJson(
      plantJsonData
    );
    if (!response.status) {
      dispatch(bulkUploadAdditiveFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(toastNotifySucess(response.message));
    }
    callback && callback(response);
  };
export const additiveFieldsLookup = (callback: VoidFunction) => async () => {
  const response = await AdditiveDetailService.additiveFieldsLookup();
  if (!response.status) {
    callback && callback([]);
  } else {
    callback && callback(response.data);
  }
};

export const searchPlantsReplacementSuggestion =
  (
    additiveId: number,
    plantId: number,
    payload: any,
    callback?: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    if (payload) {
      for (const key in payload) {
        if (payload.hasOwnProperty(key)) {
          if (payload[key] == '') {
            delete payload[key];
          }
        }
      }
    }
    const response =
      await AdditiveDetailService.searchPlantsReplacementSuggestions(
        additiveId,
        plantId,
        payload
      );
    if (!response.status) {
      dispatch(getReplacementSuggestionsFailed(response.message));
    } else {
      dispatch(getReplacementSuggestionsSuccess(response.data));
    }
    callback && callback();
  };
export const deleteAdditivePlantReplacement =
  (additiveReplacementId: number | string, callback: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response = await AdditiveDetailService.deleteAdditiveReplacement(
      additiveReplacementId
    );
    if (!response.status) {
      dispatch(failed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      callback();
      dispatch(succeeded(response.data));
      dispatch(toastNotifySucess(response.message));
    }
  };

export const getReplacementGroupGridData =
  (additiveId: number) => async (dispatch: AppDispatch) => {
    dispatch(getReplacementGroupsInProgress());

    const response = await AdditiveDetailService.getReplacementGroups(
      additiveId
    );
    if (!response.status) {
      dispatch(getReplacementGroupsFailed(response.message));
    } else {
      dispatch(getReplacementGroupsSucceeded(response.data));
    }
  };

export const createReplacementGroup =
  (
    additiveId: number,
    replacementData: ReplacementData,
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    let totalPercentage = 0;
    Object.entries(replacementData.groupData).forEach(([key, value]: any) => {
      totalPercentage = totalPercentage + value.percent;
    });
    if (totalPercentage <= 0 || totalPercentage > 100) {
      dispatch(
        toastNotifyError('Total percentage should be less than or equal to 100')
      );
    } else {
      const response = await AdditiveDetailService.createReplacementGroup(
        additiveId,
        replacementData
      );
      if (!response.status) {
        dispatch(toastNotifyError(response.message));
      } else {
        dispatch(getReplacementGroupGridData(additiveId));
        dispatch(toastNotifySucess(response.message));
        callback();
      }
    }
  };

export const updateReplacementGroup =
  (
    additiveId: number,
    groupId: number,
    replacementData: ReplacementData,
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    let totalPercentage = 0;
    Object.entries(replacementData.groupData).forEach(([key, value]: any) => {
      totalPercentage = totalPercentage + value.percent;
    });
    if (totalPercentage <= 0 || totalPercentage > 100) {
      dispatch(
        toastNotifyError('Total percentage should be less than or equal to 100')
      );
    } else {
      const response = await AdditiveDetailService.updateReplacementGroup(
        additiveId,
        groupId,
        replacementData
      );
      if (!response.status) {
        dispatch(toastNotifyError(response.message));
      } else {
        dispatch(getReplacementGroupGridData(additiveId));
        dispatch(toastNotifySucess(response.message));
        callback();
      }
    }
  };

export const deleteAdditivePlantReplacementGroup =
  (additiveId: number, groupId: number, callback: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response = await AdditiveDetailService.deleteAdditiveReplacementGroup(
      additiveId,
      groupId
    );
    if (!response.status) {
      dispatch(failed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      callback();
      dispatch(succeeded(response.data));
      dispatch(toastNotifySucess(response.message));
    }
  };

export const getReplacementGroupLogData =
  (additiveId: number, groupId: number) => async (dispatch: AppDispatch) => {
    dispatch(getReplacementGroupLogInProgress());
    const response = await AdditiveDetailService.getReplacementGroupLog(
      additiveId,
      groupId
    );
    if (!response.status) {
      dispatch(getReplacementGroupLogFailed(response.message));
    } else {
      dispatch(getReplacementGroupLogSucceeded(response.data));
    }
  };

export const getReplacementGroupLogTagsData =
  () => async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response = await AdditiveDetailService.getReplacementGroupLogTags();
    if (!response.status) {
      dispatch(getReplacementGroupLogTagFailed(response.message));
    } else {
      dispatch(getReplacementGroupLogTagSucceeded(response.data));
    }
  };

export const addReplacementGroupLog =
  (
    additiveId: number,
    replacementGroupId: number,
    formData: FormData,
    callback: ({}) => void
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response: any = await AdditiveDetailService.addReplacementGroupLog(
      additiveId,
      replacementGroupId,
      formData
    );
    if (!response.status) {
      dispatch(failed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(toastNotifySucess(response.message));
      callback && callback(response.data);
    }
  };

export const updateReplacementGroupLog =
  (
    additiveId: number,
    replacementGroupId: number,
    replacementGroupLogId: number,
    formData: FormData,
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response: any = await AdditiveDetailService.updateReplacementGroupLog(
      additiveId,
      replacementGroupId,
      replacementGroupLogId,
      formData
    );
    if (!response.status) {
      dispatch(toastNotifyError(response.message));
    } else {
      callback();
      dispatch(toastNotifySucess(response.message));
    }
  };

export const getReplacementGroupLog =
  (additiveId: number, replacementGroupId: number) =>
  async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response: any = await AdditiveDetailService.getReplacementGroupLog(
      additiveId,
      replacementGroupId
    );
    if (!response.status) {
      dispatch(getReplacementGroupLogFailed(response.message));
    } else {
      dispatch(getReplacementGroupLogSucceeded(response.data));
    }
  };

export const updateReplacementGroupStatus =
  (
    additiveId: number,
    replacementGroupId: number,
    isApproved: number,
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response: any =
      await AdditiveDetailService.updateReplacementGroupStatus(
        additiveId,
        replacementGroupId,
        isApproved
      );
    if (!response.status) {
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(toastNotifySucess(response.message));
      callback();
    }
  };

export const getAdditiveReplacementTags =
  (additiveId: number, additiveReplacementId: number, callback: ({}) => void) =>
  async (dispatch: AppDispatch) => {
    dispatch(getReplacementTagInProgress());
    const response = await AdditiveDetailService.getAdditiveReplacementTagData(
      additiveId,
      additiveReplacementId
    );
    if (!response.status) {
      dispatch(getReplacementTagFailed(response.message));
    } else {
      dispatch(getReplacementTagSucceeded(response.data));
      callback && callback(response.data);
    }
  };

export const updateReplacementTags =
  (
    additiveId: number,
    additiveReplacementId: number,
    selectedFoodCategory: LookUp[],
    selectedProductCategory: LookUp[],
    comment: string,
    replacementType: string | number,
    status: string | number,
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response = await AdditiveDetailService.updateReplacementTagsData(
      additiveId,
      additiveReplacementId,
      selectedFoodCategory,
      selectedProductCategory,
      comment,
      replacementType,
      status
    );
    if (!response.status) {
      dispatch(getReplacementTagFailed(response.message));
    } else {
      dispatch(getReplacementTagSucceeded(response));
      dispatch(toastNotifySucess(response.message));
      callback();
    }
  };
export const getFoodAnayserSettings = () => async (dispatch: AppDispatch) => {
  dispatch(inProgress());
  const response = await AdditiveDetailService.getProjectSettingData();
  if (!response.status) {
    dispatch(getProjectSettingsFailed(response.message));
  } else {
    dispatch(getProjectSettingsSucceeded(response.data));
  }
};
//Get Replacement Group Properties
export const getReplacementGroupPropsValues =
  (
    replacementGroupId: number,
    functionality: number,
    functionalityName: string
  ) =>
  async (dispatch: AppDispatch) => {
    const response = await AdditiveDetailService.getReplacementGroupProperties(
      replacementGroupId,
      functionality,
      functionalityName
    );
    if (!response.status) {
      dispatch(getReplacementGroupPropsValueFailed(response.message));
    } else if (response.status && response.code == 'GEN0009') {
      dispatch(getReplacementGroupPropsValueSucceeded({}));
    } else {
      dispatch(getReplacementGroupPropsValueSucceeded(response.data));
    }
  };
export const updateReplacementGroupPropsValues =
  (
    replacementGroupId: number,
    functionality: number,
    propertyName: string,
    propertyValue: string | number,
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(updateReplacementGroupPropertyInProgress());

    const response =
      await AdditiveDetailService.updateReplacementGroupProperties(
        replacementGroupId,
        functionality,
        propertyName,
        propertyValue
      );
    if (!response.status) {
      dispatch(updateReplacementGroupPropertyFailed(response.message));
      dispatch(toastNotifyError(response.message, response.data));
    } else {
      dispatch(updateReplacementGroupPropertySucceeded());
      callback();
    }
  };
export const setDefaultStateForProperties =
  () => async (dispatch: AppDispatch) => {
    dispatch(getReplacementGroupPropsValueSucceeded({}));
    dispatch(getReplacementTagSucceeded({}));
    dispatch(getReplacementGroupLogSucceeded({}));
  };
export const setLeftMenu =
  (leftMenu: string) => async (dispatch: AppDispatch) => {
    dispatch(setAdditiveLeftMenu(leftMenu));
  };
export const getAdditiveAssignmentData =
  (additiveId: number, filters: any) => async (dispatch: AppDispatch) => {
    dispatch(getAdditiveAssignmentsInProgress());
    const response = await AdditiveDetailService.getAdditiveAssignments(
      additiveId,
      filters
    );
    if (!response.status) {
      dispatch(getAdditiveAssignmentsFailed(response.message));
    } else {
      dispatch(getAdditiveAssignmentsSucceeded(response.data));
    }
  };

export const updateWorkStatusForAssignment =
  (
    additiveAssignmentId: number,
    workStatusData: WorkStatusData,
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response = await AdditiveDetailService.updateWorkStatus(
      additiveAssignmentId,
      workStatusData
    );
    if (!response.status) {
      dispatch(failed(response.message));
    } else {
      dispatch(succeeded(response));
      dispatch(toastNotifySucess(response.message));
      callback();
    }
  };

export const getReplacementsFilters = () => async (dispatch: AppDispatch) => {
  dispatch(inProgress());
  const response = await AdditiveDetailService.replacementFilterOptions();
  if (!response.status || !response.data.filterOptionsMap) {
    dispatch(replacementFilterOptionsFailed(response.message));
  } else {
    dispatch(replacementFilterOptionsSucceeded(response.data.filterOptionsMap));
  }
};

export const getAdditivesAssignmentFilters =
  () => async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response =
      await AdditiveDetailService.additiveAssignmentFilterOptions();
    if (!response.status || !response.data.filterOptionsMap) {
      dispatch(additiveAssignmentFilterOptionsFailed(response.message));
    } else {
      dispatch(
        additiveAssignmentFilterOptionsSucceeded(response.data.filterOptionsMap)
      );
    }
  };

export const uploadSampleSheets =
  (
    uploadSampleSheets: FormData,
    additiveId: number,
    ID: string,
    callback: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    const response = await AdditiveDetailService.saveSampleSheets(
      uploadSampleSheets,
      additiveId,
      ID
    );
    if (!response.status) {
      dispatch(uploadSampleSheetsFailed(response.message));
    } else {
      // TODO: After node change, this should be removed
      const updatedSampleSheets = response.data?.map((sampleSheet: any) => ({
        ...sampleSheet,
        sampleSheetId: sampleSheet.sampleSheetId,
      }));

      dispatch(
        uploadSampleSheetsSucceeded({
          tabID: ID,
          sampleSheets: updatedSampleSheets,
        })
      );
      dispatch(toastNotifySucess(response.message));
    }
    callback && callback();
  };

export const deleteSampleSheets =
  (ID: string, sampleSheetId: number, callback?: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    const response = await AdditiveDetailService.deleteSampleSheet(
      sampleSheetId
    );
    if (!response.status) {
      dispatch(deleteSampleSheetFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(
        deleteSampleSheetSucceeded({ tabId: ID, sampleSheetId: sampleSheetId })
      );
      callback && callback();
      dispatch(toastNotifySucess(response.message));
    }
  };
export const getOtherPriorAdditives =
  (additiveReplacementId: number) => async (dispatch: AppDispatch) => {
    dispatch(inProgress());
    const response = await AdditiveDetailService.otherPriorAdditives(
      additiveReplacementId
    );
    if (!response.status) {
      dispatch(otherPriorReplacementsFailed(response.message));
    } else {
      dispatch(otherPriorReplacementsSucceeded(response.data));
    }
  };
export const setLinkPreparationId =
  (linkPreparationId: number) => async (dispatch: AppDispatch) => {
    dispatch(setLinkPreparationIdSucceeded(linkPreparationId));
  };
export const getCommentsHistoryByreplacementId =
  (additiveReplacementId: number) => async (dispatch: AppDispatch) => {
    dispatch(getReplacementTagInProgress());
    const response =
      await AdditiveDetailService.getCommentsHistoryByReplacementId(
        additiveReplacementId
      );
    if (!response.status) {
      dispatch(getReplacementCommentsFailed(response.message));
    } else {
      dispatch(getReplacementCommentsSucceeded(response.data));
    }
  };

export default additiveDetailSlice.reducer;
