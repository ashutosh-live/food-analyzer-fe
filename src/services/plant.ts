import { fetcher } from '.';

export const plantDashboardCount = () =>
  fetcher(`/plants/get-plant-count`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  })
    .then((response) => response.json())
    .then((data) => {
      // return {
      //   status: data.status,
      //   data: data.data,
      //   message: data.message,
      // };
      return {
        status: true,
        code: 'PLANT0033',
        message: 'Plant Count display Successfully.',
        data: [
          {
            plantStatusId: 1,
            plantStatusName: 'unassigned',
            count: 5,
            percentage: '41.67',
          },
          {
            plantStatusId: 3,
            plantStatusName: 'research completed',
            count: 7,
            percentage: '58.33',
          },
        ],
      };
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: null,
        message: error,
      };
    });
