import { fetcher } from '.';

export const login = (username: string, password: string) =>
  fetcher(`/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
    body: JSON.stringify({
      email: username,
      password,
    }),
  })
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      return {
        status: true,
        userDetails: {
          name: 'Tulika Goel',
          email: 'tulika@chetaksoftware.com',
        },
        message: '',
      };
      // return data;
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
  const status = email == 'tulika@chetaksoftware.com';
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return {
    errorMsg: !status ? 'Email not found' : '',
    successMsg: status
      ? 'Please check your email for password reset link.'
      : '',
  };
};
