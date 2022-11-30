import { fetcher } from '../../../services';
import { TaskFormData } from '../../../utils/types';
import { AddLabSampleType, UpdateLabSampleType } from '../types/types';

export const getLabSamplesByPlantId = (plantId: number) =>
  fetcher(`/plants/get-lab-sample/${plantId}`, {
    method: 'POST',
  })
    .then((response) => response.json())
    .then((data) => {
      return data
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
      return data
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
      return data
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });