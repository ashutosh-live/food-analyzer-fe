import { fetcher } from '.';

export const getAdditiveDetail = (additiveId: number) =>
  fetcher(`/additive/detail/${additiveId}`, {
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
