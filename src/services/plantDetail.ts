import { PlantData, PlantFunctionality } from '../utils/types';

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

export const getLookUp = () => {
  const data = require('../mock-data/plantFunctionlitiesLookUp.json');
  return { status: true, ...data };
};
// export const getPlantPartsLookUp = () =>
//   fetcher(`/plants/detail`, {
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

export const getPlantPartsLookUp = () => {
  const data = require('../mock-data/plantPartsLookUp.json');
  return { status: true, ...data };
};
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

export const updatePlantFunctionality = (
  functionalityFormData: PlantFunctionality,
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

export const getPlantProperties = (
  plantId: number,
  combinationId: number,
  params: object
) =>
  fetcher(`/plants/properties/64`, {
    method: 'POST',
    body: JSON.stringify(params),
  })
    .then((response) => response.json())
    .then((data) => {
      console.log(combinationId);
      return data;
    })
    .catch((error) => {
      console.error('Error:', error);
      console.log(combinationId);
      console.log(plantId);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const getPhysicoChemicalProps = (plantId: number, plantPartId: number) =>
  fetcher(`/plants/get-physico-chemical-detail-by-plantpart/6041/64`, {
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
export const getOrganolepticProps = (plantId: number, plantPartId: number) =>
  fetcher(`/plants/get-organoleptic-detail-by-plantpart/6041/64`, {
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
export const getNutrionalProps = (plantId: number, plantPartId: number) =>
  fetcher(`/plants/get-nutrional-information-detail-by-plantpart/6041/64`, {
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

export const getToxicologyProps = (plantId: number, plantPartId: number) =>
  fetcher(`/plants/get-toxicology-detail-by-plantpart/6041/64`, {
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

export const getSustainabilityProps = (plantId: number, plantPartId: number) =>
  fetcher(`/plants/get-sustainability-detail-by-plantpart/6041/64`, {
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
export const getAyurvedaProps = (plantId: number, plantPartId: number) =>
  fetcher(`/plants/get-ayurveda-detail-by-plantpart/6041/64`, {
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

export const updatePlantProp = (
  propertyType: string,
  plantId: number,
  plantPartId: number,
  propertyName: string,
  propertyValue: string
) =>
  fetcher(`/plants/physico-chemical`, {
    method: 'PUT',
    body: JSON.stringify({
      propertyType: propertyType,
      plantId: plantId,
      plantPartId: plantPartId,
      propertyName: propertyName,
      propertyValue: propertyValue,
    }),
  })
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
