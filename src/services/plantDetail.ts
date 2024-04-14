import { PlantData, PlantExtraction, PlantFunctionality } from '../utils/types';

import { fetcher } from '.';

export const getPlantDetail = (plantId: number) =>
  fetcher(`/plants/detail/${plantId}`, {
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
export const getPlantImages = (plantId: number) =>
  fetcher(`/plants/plant-image-list/${plantId}/1`, {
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

// export const getPlantExtractions = (plantId: number) => {
//   const data = require('../mock-data/plantsExtractionsData.json');
//   return { status: true, ...data };
// };
// Get Plant Extractions List
export const getPlantExtractions = (plantId: number) =>
  fetcher(`/plants/get-plant-extraction/${plantId}`, {
    method: 'POST',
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

// export const getPlantFunctionalities = (plantId: number) => {
//   const data = require('../mock-data/plantsFunctionalityData.json');
//   return { status: true, ...data };
// };
export const getPlantFunctionalities = (plantId: number) =>
  fetcher(`/plants/get-functionalities-list/${plantId}`, {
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

export const savePlantDetail = (plantData: PlantData, plantId: number) =>
  fetcher(`/plants/update/${plantId}`, {
    method: 'PUT',
    body: JSON.stringify(plantData),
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

export const savePlantImages = (uploadPlantImages: FormData, plantId: number) =>
  fetcher(`/plants/save-files/${plantId}`, {
    method: 'POST',
    headers: {},
    body: uploadPlantImages,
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

export const getLookUp = () =>
  fetcher(`/plants/get-functionalities-list`, {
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
// export const getLookUp = () => {
//   const data = require('../mock-data/plantFunctionlitiesLookUp.json');
//   return { status: true, ...data };
// };

export const getPlantPartsLookUp = () =>
  fetcher(`/plants/get-plants-parts-list`, {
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

export const getPlantSubPartsLookUp = () =>
  fetcher(`/plants/get-plants-sub-parts-list`, {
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

export const getSourceLookUp = () =>
  fetcher(`/plants/source-list`, {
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
export const getPlantFormsLookUp = () =>
  fetcher(`/plants/form-list`, {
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
export const getLabVidationLookUp = (plantId: number) =>
  fetcher(`/plants/get-lab-samples/${plantId}`, {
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

export const updatePlantFunctionality = (
  functionalityFormData: object,
  plantFunctionalityId: number
) =>
  fetcher(`/plants/update-functionalities/${plantFunctionalityId}`, {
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

export const updatePlantExtraction = (
  extractionFormData: PlantExtraction,
  plantExtractionId: number
) =>
  fetcher(`/plants/update-plant-extraction/${plantExtractionId}`, {
    method: 'PUT',
    body: JSON.stringify(extractionFormData),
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

export const deletePlantImage = (imageId: number) =>
  fetcher(`/plants/plant-image/${imageId}`, {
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

export const setDefaultPlantImage = (plantId: number, imageId: number) =>
  fetcher(`/plants/set-default-image`, {
    method: 'PUT',
    body: JSON.stringify({ plantId: plantId, plantImageId: imageId }),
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
export const savePlantFunctionality = (
  functionalityFormData: PlantFunctionality
) =>
  fetcher(`/plants/add-functionalities`, {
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

export const savePlantExtraction = (extractionFormData: PlantExtraction) =>
  fetcher(`/plants/add-plant-extraction`, {
    method: 'POST',
    body: JSON.stringify(extractionFormData),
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

export const getPlantProperties = (
  plantId: number,
  plantExtractionId: number,
  params: object
) =>
  fetcher(`/plants/properties/${plantExtractionId}/${plantId}`, {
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

export const updatePlantProp = (
  propertyType: string,
  plantId: number,
  plantExtractionId: number,
  propertyName: string,
  propertyValue: string | number
) =>
  fetcher(`/plants/update-properties`, {
    method: 'PUT',
    body: JSON.stringify({
      propertyType: propertyType,
      plantId: plantId,
      plantExtractionId: plantExtractionId,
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
export const updateSustainabilityAyurvedaProp = (
  propertyType: string,
  plantId: number,
  propertyName: string,
  propertyValue: string | number
) =>
  fetcher(`/plants/update-sustainability-ayurveda-properties`, {
    method: 'PUT',
    body: JSON.stringify({
      propertyType: propertyType,
      plantId: plantId,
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
export const updateStatus = (plantId: number) =>
  fetcher(`/plants/update-status/${plantId}`, {
    method: 'PUT',
    body: JSON.stringify({
      plantId: plantId,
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
export const getPlantExtractionsByPlantPart = (
  plantId: number,
  plantPart: number
) =>
  fetcher(`/plants/get-plant-extraction/${plantId}/${plantPart}`, {
    method: 'POST',
  })
    .then((response) => response.json())
    .then((data) => {
      console.log(`/plants/get-plant-extraction/${plantId}/${plantPart}`, data);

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
export const getPlantActivityLogs = (plantId: number) =>
  fetcher(`/plants/get-activity-log/${plantId}`, {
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

export const updateReworkPending = (plantId: number) =>
  fetcher(`/plants/add-status-to-rework/${plantId}`, {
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
export const bulkUploadPlant = (file: FormData) =>
  fetcher(`/plants/plant-csv-bulkupload`, {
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
export const bulkUploadPlantJson = (plantJsonData: any) =>
  fetcher(`/plants/json-bulkupload`, {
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

export const markPlantAsOriginal = (
  plantId: number,
  isOriginal: string,
  scientificName: string | undefined
) =>
  fetcher(`/plants/mark-plant-original/${plantId}`, {
    method: 'POST',
    body: JSON.stringify({
      isOriginal: isOriginal,
      scientificName: scientificName,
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
export const getLatestSuppliersId = () =>
  fetcher(`/plants/get-latest-lab-sample-id`, {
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

export const getGeoAreaLookUpValues = () =>
  fetcher(`/plants/get-geographical-area-list`, {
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
export const saveSampleSheet = (sampleSheet: FormData, labSampleId: number) =>
  fetcher(`/plants/save-sample-sheet/${labSampleId}`, {
    method: 'POST',
    headers: {},
    body: sampleSheet,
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

    export const saveFunctionalitySheet = (sampleSheet: FormData, functionalityId: number) =>
    fetcher(`/plants/save-functionality-sheet/${functionalityId}`, {
      method: 'POST',
      headers: {},
      body: sampleSheet,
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
