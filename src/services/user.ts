import { fetcher } from '.';
import { UpdateUserStatus } from '../utils/types';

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

// export const usersGridData = (filters: []) => {
//   const data = require('../mock-data/usersGridData.json');
//   return { status: true, ...data };
// };
export const usersGridData = (filters: object) =>
  fetcher(`/users/get-users-list`, {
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

export const getUserDetails = (userId: number) =>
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

export const updateUserDetails = (updateDetails: object, userId: number) =>
  fetcher(`/users/edit-profile/${userId}`, {
    method: 'PUT',
    body: JSON.stringify(updateDetails),
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        userDetails: null,
        message: error,
      };
    });
// export const getRolesList = () => {
//   const data = require('../mock-data/rolesLookUp.json');
//   return { status: true, ...data };
// };
export const getRolesList = () =>
  fetcher(`/users/get-roles-list`, {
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
export const addUserDetails = (updateDetails: object) =>
  fetcher(`/users/create-user`, {
    method: 'POST',
    body: JSON.stringify(updateDetails),
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        userDetails: null,
        message: error,
      };
    });

export const updateUsersStatus = (userData: UpdateUserStatus[]) =>
  fetcher(`/users/update-status`, {
    method: 'PUT',
    body: JSON.stringify(userData),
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

export const userExist = (email: string) =>
  fetcher(`/users/is-user-exist`, {
    method: 'POST',
    body: JSON.stringify({ email: email }),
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
