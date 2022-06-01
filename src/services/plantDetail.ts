import { PlantData } from '../utils/types';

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
export const getPlantFunctionalities = (plantId: number) => {
  console.log(plantId);
  const data = require('../mock-data/plantsFunctionalityData.json');
  return { status: true, ...data };
};
// export const getPlantFunctionalities = (plantId: number) =>
//   fetcher(`/plants/get-functionalities-list/${plantId}`, {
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
