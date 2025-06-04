import { fetcher } from '.';

export const getGNPShData = (params: object) =>
  fetcher(`/gnps/find-strains-by-formula`, {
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