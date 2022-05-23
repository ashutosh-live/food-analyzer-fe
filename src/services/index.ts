export const fetcher = (endpoint: string, params: RequestInit) => {
  return fetch(
    `http://${process.env.API_HOST}:${process.env.API_PORT}/api/V1${endpoint}`,
    {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
      mode: 'cors',
      credentials: 'include',
      ...params,
    }
  );
};
