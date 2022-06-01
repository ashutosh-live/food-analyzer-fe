import { fetcher } from '.';

export const changePassword = (password: object) =>
    fetcher(`/auth/change-password`, {
        method: 'PUT',
        body: JSON.stringify(password),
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
        message: error,
      };
    });