import { fetcherPython } from '.';

export const getGeneIds = (geneId: number | string) =>
  fetcherPython(`?term=${geneId}`, {
    method: 'GET',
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
