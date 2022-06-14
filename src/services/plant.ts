import { fetcher } from '.';
import { TaskFormData } from '../utils/types';

export const plantDashboardCount = () =>
  fetcher(`/plants/get-plant-count`, {
    method: 'GET',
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

// export const plantsFilterOptions = () => {
//   const data = require('../mock-data/plantsGridFilterOptions.json');
//   return { status: true, ...data };
// };

export const plantsFilterOptions = () =>
  fetcher(`/plants/filters-list`, {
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

// export const plantsGridData = (filters: []) => {
//   const data = require('../mock-data/plantsGridData.json');
//   return { status: true, ...data };
// };
export const plantsGridData = (filters: []) =>
  fetcher(`/plants/get-plant-list`, {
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

// export const plantStagesLookUp = () => {
//   const data = require('../mock-data/stagesLookUp.json');
//   return { status: true, ...data };
// };
export const plantStagesLookUp = () =>
  fetcher(`/plants/status-list`, {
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

export const assignedToLookUp = () => {
  const data = require('../mock-data/assignedTo.json');
  return { status: true, ...data };
};
// export const assignedToLookUp = () =>
//   fetcher(`/plants/assinged-to-list`, {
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

export const createPlantTasks = (taskFormData: TaskFormData[]) =>
  fetcher(`/plants/update-task`, {
    method: 'PUT',
    body: JSON.stringify(taskFormData),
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
