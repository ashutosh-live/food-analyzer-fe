import { fetcher } from '.';
import { AddLabSampleType, UpdateLabSampleType } from '../utils/types';
export const getLabSamplesByPlantId = (plantId: number) =>
  fetcher(`/plants/get-lab-sample/${plantId}`, {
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

export const addLabSample = (labSampleData: AddLabSampleType) =>
  fetcher(`/plants/add-lab-sample`, {
    method: 'POST',
    body: JSON.stringify(labSampleData),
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

export const updateLabSample = (labSampleData: UpdateLabSampleType) =>
  fetcher(`/plants/update-lab-sample`, {
    method: 'POST',
    body: JSON.stringify(labSampleData),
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
export const updateInventoryFiles = (formData: FormData, labSampleId: number) =>
  fetcher(`/plants/save-inventory-documents/${labSampleId}`, {
    method: 'POST',
    headers: {},
    body: formData,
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
