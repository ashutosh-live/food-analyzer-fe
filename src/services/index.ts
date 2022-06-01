export const fetcher = (endpoint: string, params: RequestInit) => {
  return fetch(`${process.env.API_URL}/api/V1${endpoint}`, {
    // headers: {
    //   'Content-Type': 'application/json; charset=utf-8',
    // },
    mode: 'cors',
    credentials: 'include',
    ...params,
  });
};