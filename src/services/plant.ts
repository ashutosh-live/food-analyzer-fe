import { fetcher } from '.';

export const plantDashboardCount = () =>
  fetcher(`/plants/get-plant-count`, {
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

// export const plantsFilterOptions = () => {
//   const data = require('../mock-data/plantsGridFilterOptions.json');
//   return { status: true, ...data };
// };

export const plantsFilterOptions = () =>
  fetcher(`/plants/filters-list`, {
    method: 'GET',
  })
    .then((response) => response.json())
    .then((data) => {
      return {
        status: data.status,
        filterOptionsMap: data.data.filterOptionsMap,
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

// const data = require('../mock-data/plantsGridData.json');
// return { status: true, ...data };

export const plantsGridData = () =>
  fetcher(`/plants/get-plant-list`, {
    method: 'POST',
  })
    .then((response) => response.json())
    .then((data) => {
      return {
        status: data.status,
        rowList: data.data.rowList,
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
