import { fetcher } from '.';

export const login = (username: string, password: string) =>
  fetcher(`/auth/login`, {
    method: 'POST',
    body: JSON.stringify({
      email: username,
      password,
    }),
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

export const forgotPassword = (email: string) =>
  fetcher(`/auth/forgot-password`, {
    method: 'POST',
    body: JSON.stringify({
      email,
    }),
  })
    .then((response) => response.json())
    .then((data) => {
      return data;
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        userDetails: null,
        message: error,
      };
    });

export const updateProfile = (updateDetails: object) =>
  fetcher(`/auth/edit-profile`, {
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

export const getAuthUserDetails = (authUserId: number) =>
  fetcher(`/users/user-details/${authUserId}`, {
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
