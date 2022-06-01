import { PlantData } from '../utils/types';

import { fetcher } from '.';

export const getPlantDetail = (plantId: number) =>
  fetcher(`/plants/detail/${plantId}`, {
    method: 'GET',
  })
    .then((response) => response.json())
    .then((data) => {
      return {
        status: data.status,
        data: data.data,
        message: data.message,
      };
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
//   console.log(plantId);
//   const data = require('../mock-data/plantsFunctionalityData.json');
//   return { status: true, ...data };
// };
export const getPlantFunctionalities = (plantId: number) =>
  fetcher(`/plants/get-functionalities-list/${plantId}`, {
    method: 'GET',
  })
    .then((response) => response.json())
    .then((data) => {
      return {
        status: data.status,
        data: data.data,
        message: data.message,
      };
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });

export const savePlantDetail = (plantData: PlantData) => {
  fetcher(`/plants/update/${plantData.id}`, {
    method: 'POST',
    body: JSON.stringify(plantData),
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
};
export const savePlantImages = (uploadPlantImages: FormData) => {
  console.log(uploadPlantImages);
  fetcher(`/plants/save-files/642`, {
    method: 'POST',
    // headers: { 'Content-Type': 'multipart/form-data' },
    body: uploadPlantImages,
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
};
