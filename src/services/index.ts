export const fetcher = (endpoint: string, params: RequestInit) => {
  return fetch(`https://${process.env.API_HOST}/api/V1${endpoint}`, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
    mode: 'cors',
    credentials: 'include',
    ...params,
  });
};
