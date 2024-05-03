import { fetcher } from '.';

export const vectorGridData = (filters: []) =>
  fetcher(`/dashboard/get-gene-list`, {
    method: 'POST',
    body: JSON.stringify(filters),
  })
    .then((response) => response.json())
    .then((data) => {
      return data;
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
    export const microbStrainGridData = (filters: []) =>
    fetcher(`/dashboard/get-atcc-list`, {
      method: 'POST',
      body: JSON.stringify(filters),
    })
      .then((response) => response.json())
      .then((data) => {
        return data;
      })
      .catch((error) => {
        console.error('Error:', error);
        return {
          status: false,
          data: [],
          message: error,
        };
      });   
