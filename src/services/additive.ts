import { fetcher } from '.';
import { AssignAdditiveTask, TaskFormData } from '../utils/types';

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
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });

// export const additivesGridData = (filters: []) => {
//   const data = require('../mock-data/additivesGridData.json');
//   return { status: true, ...data };
// };
export const additivesGridData = (filters: []) =>
  fetcher(`/additives/get-additive-list`, {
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
export const additiveStagesLookUp = () =>
  fetcher(`/additives/status-list`, {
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

export const assignedToLookUp = () =>
  fetcher(`/additives/assigned-to-list`, {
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

export const assignAdditiveTasks = (taskFormData: AssignAdditiveTask[]) =>
  fetcher(`/additives/assign-with-categories`, {
    method: 'POST',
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
export const additivesAssignmentGridData = (filters: []) =>
  fetcher(`/additives/assign-with-categories-list`, {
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
