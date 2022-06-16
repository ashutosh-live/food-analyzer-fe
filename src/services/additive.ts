import { fetcher } from '.';
import { TaskFormData } from '../utils/types';

export const additiveDashboardCount = () =>
  fetcher(`/additives/get-additive-count`, {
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

// export const additivesFilterOptions = () => {
//   const data = require('../mock-data/additivesGridFilterOptions.json');
//   return { status: true, ...data };
// };

export const additivesFilterOptions = () =>
  fetcher(`/additives/filters-list`, {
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

export const additivesGridData = (filters: []) => {
  const data = require('../mock-data/additivesGridData.json');
  console.log(filters);
  return { status: true, ...data };
};
// export const additivesGridData = (filters: []) =>
//   fetcher(`/additives/get-additive-list`, {
//     method: 'POST',
//     body: JSON.stringify(filters),
//   })
//     .then((response) => response.json())
//     .then((data) => {
//       console.log(data);
//       return data;
//     })
//     .catch((error) => {
//       console.error('Error:', error);
//       return {
//         status: false,
//         data: [],
//         message: error,
//       };
//     });
export const additiveStagesLookUp = () => {
  const data = require('../mock-data/stagesLookUp.json');
  return { status: true, ...data };
};

// export const additiveStagesLookUp = () =>
//   fetcher(`/additives/status-list`, {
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

export const assignedToLookUp = () => {
  const data = require('../mock-data/assignedTo.json');
  return { status: true, ...data };
};
// export const assignedToLookUp = () =>
//   fetcher(`/additives/assinged-to-list`, {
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

export const createAdditiveTasks = (taskFormData: TaskFormData[]) =>
  fetcher(`/additives/update-task`, {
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
