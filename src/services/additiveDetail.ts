import { fetcher } from '.';
import { FoodCategoryLookUp, LookUp, ProductCategoryLookUp, ReplacementData, WorkStatusData } from '../utils/types';

export const getAdditiveDetail = (additiveId: number) =>
  fetcher(`/additive/detail/${additiveId}`, {
    method: 'GET',
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });

// export const getLanguageLookUp = () => {
//   const data = require('../mock-data/languageLookUp.json');
//   return { status: true, ...data };
// };

export const getLanguageLookUp = () =>
  fetcher(`/additives/language-list`, {
    method: 'GET',
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });

export const getAdditiveProperties = (additiveId: number, params: object) =>
  fetcher(`/additives/properties/${additiveId}`, {
    method: 'POST',
    body: JSON.stringify(params),
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const updateAdditiveProp = (
  propertyType: string,
  additiveId: number,
  propertyName: string,
  propertyValue: string
) =>
  fetcher(`/additives/update-properties`, {
    method: 'PUT',
    body: JSON.stringify({
      propertyType: propertyType,
      additiveId: additiveId,
      propertyName: propertyName,
      propertyValue: propertyValue,
    }),
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const getPlantReplacementSuggestions = (
  searchKey: string,
  functionality: number
) =>
  fetcher(
    `/plants/search-for-replacement/${functionality}?searchKey=${searchKey}`,
    {
      method: 'GET',
    }
  )
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });

export const getReplacements = (additiveId: number, filters?: object) =>
  fetcher(`/additives/get-replacements-list/${additiveId}`, {
    method: 'POST',
    body: JSON.stringify(filters),
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const addReplacements = (
  additiveId: number,
  plantFunctionalityId: number,
  plantExtractionId: number,
  foodCategory: FoodCategoryLookUp[],
  productCategory: ProductCategoryLookUp[],
  comment: string,
  status: string | number,
  replacementType: number | string
) =>
  fetcher(`/additives/add-replacements`, {
    method: 'POST',
    body: JSON.stringify({
      additiveId: additiveId,
      plantFunctionalityId: plantFunctionalityId,
      plantExtractionId: plantExtractionId,
      foodCategory: foodCategory,
      productCategory: productCategory,
      comment: comment,
      status: status,
      replacementType: replacementType,
    }),
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const getPlantExtractionsByPlantPart = (
  plantId: number,
  plantPart: number
) =>
  fetcher(`/plants/get-plant-extraction/${plantId}/${plantPart}`, {
    method: 'POST',
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const getPlantFunctionalitiesByFunctionalityId = (
  plantId: number,
  functionality: number
) =>
  fetcher(`/plants/get-functionalities-list/${plantId}/${functionality}`, {
    method: 'POST',
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const updateStatus = (additiveId: number) =>
  fetcher(`/additives/update-status/${additiveId}`, {
    method: 'PUT',
    body: JSON.stringify({
      additiveId: additiveId,
    }),
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const updateReworkStatus = (additiveId: number) =>
  fetcher(`/additives/add-status-to-rework/${additiveId}`, {
    method: 'PUT',
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const getSynonyms = (additiveId: number) =>
  fetcher(`/additives/get-synonyms/${additiveId}`, {
    method: 'GET',
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const updateSynonyms = (
  functionalityFormData: object,
  additiveId: number,
  additiveSynonymId: number
) =>
  fetcher(`/additives/synonyms/${additiveId}/${additiveSynonymId}`, {
    method: 'PUT',
    body: JSON.stringify(functionalityFormData),
  })
    .then((response) => response.json())
    .then((data) => {
      return data;
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const saveSynonyms = (
  additiveId: number,
  functionalityFormData: object
) =>
  fetcher(`/additives/synonyms/${additiveId}`, {
    method: 'POST',
    body: JSON.stringify(functionalityFormData),
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const getAdditiveActivityLogs = (additiveId: number) =>
  fetcher(`/additives/get-activity-log/${additiveId}`, {
    method: 'POST',
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const bulkUploadAdditive = (file: FormData) =>
  fetcher(`/additives/csv-bulkupload`, {
    method: 'POST',
    headers: {},
    body: file,
  })
    .then((response) => response.json())
    .then((data) => {
      return data;
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const bulkUploadAdditiveJson = (plantJsonData: any) =>
  fetcher(`/additives/json-bulkupload`, {
    method: 'POST',
    body: JSON.stringify(plantJsonData),
  })
    .then((response) => response.json())
    .then((data) => {
      return data;
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const additiveFieldsLookup = () =>
  fetcher(`/additives/additive-fields-lookup`, {
    method: 'GET',
  })
    .then((response) => response.json())
    .then((data) => {
      return data;
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });

// export const bulkUploadAdditive = (file: FormData) => {
//   const data = require('../mock-data/bulkUploadAdditive.json');
//   return { status: true, ...data };
// };

export const searchPlantsReplacementSuggestions = (
  additiveId: number,
  plantId: number,
  payload: any
) =>
  fetcher(
    `/plants/search-plant-replacement-suggestion/${plantId}/${additiveId}`,
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  )
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const deleteAdditiveReplacement = (
  additiveReplacementId: number | string
) =>
  fetcher(`/additives/delete-plant-replacement/${additiveReplacementId}`, {
    method: 'DELETE',
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });

// export const getReplacementGroups = (additiveId: number) =>
//   fetcher(`/products/${additiveId}/get-replacement-groups`, {
//     method: 'GET',
//   })
//     .then((response) => response.json())
//     .then((data) => data)
//     .catch((error) => {
//       console.error('Error:', error);
//       return {
//         status: false,
//         data: [],
//         message: error,
//       };
//     });
export const createReplacementGroup = (
  additiveId: number,
  replacementData: ReplacementData
) =>
  fetcher(`/additiveReplacements/create-replacement-group/${additiveId}`, {
    method: 'POST',
    body: JSON.stringify(replacementData),
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });

export const updateReplacementGroup = (
  additiveId: number,
  groupId: number,
  replacementData: ReplacementData
) =>
  fetcher(
    `/additiveReplacements/update-replacement-group/${additiveId}/${groupId}`,
    {
      method: 'PUT',
      body: JSON.stringify(replacementData),
    }
  )
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });

export const deleteAdditiveReplacementGroup = (
  additiveId: number | string,
  groupId: number
) =>
  fetcher(
    `/additiveReplacements/delete-replacement-group/${additiveId}/${groupId}`,
    {
      method: 'DELETE',
    }
  )
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
//add replacement log
export const addReplacementGroupLog = async (
  additiveId: number,
  replacementGroupId: number,
  formData: FormData
) =>
  fetcher(
    `/additiveReplacements/create-replacement-group-logs/${additiveId}/${replacementGroupId}`,
    {
      method: 'POST',
      headers: {},
      body: formData,
    }
  )
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });

export const updateReplacementGroupLog = async (
  additiveId: number,
  replacementGroupId: number,
  replacementGroupLogId: number,
  formData: FormData
) =>
  fetcher(
    `/additiveReplacements/update-replacement-group-logs/${additiveId}/${replacementGroupId}/${replacementGroupLogId}`,
    {
      method: 'POST',
      headers: {},
      body: formData,
    }
  )
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
// export const getReplacementGroups = (additiveId: number) => {
//   console.log(additiveId);
//   const data = require('../mock-data/replacementGroupData.json');
//   return { status: true, ...data };
// };
export const getReplacementGroups = (additiveId: number) =>
  fetcher(
    `/additiveReplacements/get-additive-replacement-groups/${additiveId}`,
    {
      method: 'GET',
    }
  )
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      return data;
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
// export const getProductCategoriesLookUp = () => {
//   const data = require('../mock-data/productCategoryLookUp.json');
//   return { status: true, ...data };
// };
export const getProductCategoriesLookUp = () =>
  fetcher(`/additives/product-categories-lookup`, {
    method: 'GET',
  })
    .then((response) => response.json())
    .then((data) => {
      return data;
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
// export const getFoodCategoriesLookUp = () => {
//   const data = require('../mock-data/foodCategoryLookUp.json');
//   return { status: true, ...data };
// };
export const getFoodCategoriesLookUp = () =>
  fetcher(`/additives/food-categories-lookup`, {
    method: 'GET',
  })
    .then((response) => response.json())
    .then((data) => {
      return data;
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });

// export const getReplacementGroupLog = (additiveId: number, groupId: number) => {
//   console.log(additiveId, groupId);
//   const data = require('../mock-data/replacementGroupLog.json');
//   return { status: true, ...data };
// };
export const getReplacementGroupLog = (additiveId: number, groupId: number) =>
  fetcher(
    `/additiveReplacements/additive-replacement-group-log-details/${additiveId}/${groupId}`,
    {
      method: 'GET',
    }
  )
    .then((response) => response.json())
    .then((data) => {
      return data;
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });

// export const getReplacementTags = () => {
//   const data = require('../mock-data/replacementTags.json');
//   return { status: true, ...data };
// };
export const getReplacementGroupLogTags = () =>
  fetcher(`/additiveReplacements/replacement-group-log-tags`, {
    method: 'GET',
  })
    .then((response) => response.json())
    .then((data) => {
      return data;
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
//update additive replacement group status
export const updateReplacementGroupStatus = (
  additiveId: number,
  replacementGroupId: number,
  isApproved: number
) =>
  fetcher(
    `/additiveReplacements/update-replacement-group-log-status/${additiveId}/${replacementGroupId}`,
    {
      method: 'PUT',
      body: JSON.stringify({
        isApproved: isApproved,
      }),
    }
  )
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
//get additive replacement tags
// export const getAdditiveReplacementTagData = (
//   additiveId: number,
//   additiveReplacementId: number
// ) => {
//   console.log(additiveId, additiveReplacementId);
//   const data = require('../mock-data/replacementGroupTagData.json');
//   return { status: true, ...data };
// };

export const getAdditiveReplacementTagData = (
  additiveId: number,
  additiveReplacementId: number
) =>
  fetcher(
    `/additiveReplacements/get-additive-replacement-tags/${additiveId}/${additiveReplacementId}`,
    {
      method: 'GET',
    }
  )
    .then((response) => response.json())
    .then((data) => {
      return data;
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
//update additive replacement tags
export const updateReplacementTagsData = (
  additiveId: number,
  additiveReplacementId: number,
  selectedFoodCategory: LookUp[],
  selectedProductCategory: LookUp[],
  comment: string,
  replacementType: string | number,
  status: string | number
) =>
  fetcher(
    `/additiveReplacements/update-replacement-tags/${additiveId}/${additiveReplacementId}`,
    {
      method: 'PUT',
      body: JSON.stringify({
        foodCategory: selectedFoodCategory,
        productCategory: selectedProductCategory,
        comment: comment,
        replacementType: replacementType,
        status: status,
      }),
    }
  )
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });

export const getProjectSettingData = () =>
  fetcher(`/project/get-project-settings`, {
    method: 'POST',
    body: JSON.stringify({
      appName: 'food-analyser',
    }),
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });

export const getReplacementGroupProperties = (
  additiveReplacementGroupId: number,
  functionality: number,
  functionalityName: string
) =>
  fetcher(
    `/additiveReplacements/replacement-group-properties/${additiveReplacementGroupId}/${functionality}`,
    {
      method: 'POST',
      body: JSON.stringify({
        functionalityName: functionalityName,
      }),
    }
  )
    .then((response) => response.json())
    .then((data) => {
      return data;
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });

export const updateReplacementGroupProperties = (
  additiveReplacementGroupId: number,
  functionality: number,
  propertyName: string,
  propertyValue: string | number
) =>
  fetcher(
    `/additiveReplacements/update-replacement-group-properties/${additiveReplacementGroupId}/${functionality}`,
    {
      method: 'PUT',
      body: JSON.stringify({
        replacementGroupId: additiveReplacementGroupId,
        propertyName: propertyName,
        propertyValue: propertyValue,
      }),
    }
  )
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });

export const getAdditiveAssignments = (additiveId: number, filters: any) =>
  fetcher(`/additives/assign-with-categories-list/${additiveId}`, {
    method: 'POST',
    body: JSON.stringify(filters),
  })
    .then((response) => response.json())
    .then((data) => {
      return data;
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
//update additive replacement tags
export const updateWorkStatus = (
  additiveAssignmentId: number,
  workStatusData: WorkStatusData
) =>
  fetcher(`/additives/update-work-status/${additiveAssignmentId}`, {
    method: 'PUT',
    body: JSON.stringify(workStatusData),
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const replacementFilterOptions = () =>
  fetcher(`/additives/replacement-filters-list`, {
    method: 'GET',
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const additiveAssignmentFilterOptions = () =>
  fetcher(`/additives/additive-assignment-filters-list`, {
    method: 'GET',
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const saveSampleSheets = (
  uploadSampleSheets: FormData,
  additiveId: number,
  ID: string
) =>
  fetcher(`/additives/upload-additive-sheets/${ID}/${additiveId}`, {
    method: 'POST',
    headers: {},
    body: uploadSampleSheets,
  })
    .then((response) => response.json())
    .then((data) => {
      return data;
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });

export const deleteSampleSheet = (sampleSheetIdId: number) =>
  fetcher(`/additives/delete-additive-sheets/${sampleSheetIdId}`, {
    method: 'DELETE',
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const otherPriorAdditives = (additiveReplacementId: number) =>
  fetcher(
    `/additiveReplacements/get-other-additives/${additiveReplacementId}`,
    {
      method: 'GET',
    }
  )
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const getCommentsHistoryByReplacementId = (
  additiveReplacementId: number
) =>
  fetcher(
    `/additiveReplacements/get-replacements-comment-history/${additiveReplacementId}`,
    {
      method: 'GET',
    }
  )
    .then((response) => response.json())
    .then((data) => {
      return data;
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
