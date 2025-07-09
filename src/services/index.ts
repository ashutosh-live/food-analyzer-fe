export const fetcher = (endpoint: string, params: RequestInit) => {
  return fetch(`${process.env.API_URL}/api/V1${endpoint}`, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
    mode: 'cors',
    credentials: 'include',
    ...params,
  });
};
export const fetcherPython = (endpoint: string, params: RequestInit) => {
  return fetch(`${process.env.PYTHON_API_URL}/${endpoint}`, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
    mode: 'cors',
    ...params,
  });
};

export const fetcherMl = (endpoint: string, params: RequestInit) => {
  return fetch(`https://dev.ml.charaka.tech/api/V1${endpoint}`, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
    mode: 'cors',
    credentials: 'include',
    ...params,
  });
};