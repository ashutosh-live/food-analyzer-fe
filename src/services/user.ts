import { fetcher } from '.';

// export const userDashboardCount = () => {
//   const data = require('../mock-data/userDashboardCount.json');
//   return { status: true, ...data };
// };

export const userDashboardCount = () =>
  fetcher(`/users/get-roles-count`, {
    method: 'GET',
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: null,
        message: error,
      };
    });

// export const usersFilterOptions = () => {
//   const data = require('../mock-data/usersGridFilterOptions.json');
//   return { status: true, ...data };
// };
export const usersFilterOptions = () =>
  fetcher(`/users/filters-list`, {
    method: 'GET',
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: null,
        message: error,
      };
    });

export const usersGridData = (filters: []) => {
  const data = require('../mock-data/usersGridData.json');
  return { status: true, ...data };
};

export const getUserProfile = (userId: number) =>
  fetcher(`/users/user-details/${userId}`, {
    method: 'GET',
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      return {
        status: false,
        userDetails: null,
        message: error,
      };
    });
