import { fetcher } from '.';

export const getSmartSearchData = (params: object) =>
  fetcher(`/versionCode/get-smart-search/`, {
    method: 'POST',
    body: JSON.stringify(params),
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