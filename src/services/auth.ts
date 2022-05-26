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

export const forgotPassword = async (email: string) => {
  const status = email;
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return {
    errorMsg: !status ? 'Email not found' : '',
    successMsg: status
      ? 'Please check your email for password reset link.'
      : '',
  };
};

export const updateProfile = (updateDetails) =>
  fetcher(`/auth/edit-profile`, {
    method: 'PUT',
    body: JSON.stringify({
      updateDetails
    }),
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
        userDetails: null,
        message: error,
      };
    });
