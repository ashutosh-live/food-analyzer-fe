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
            statusId: 1,
            statusName: 'unassigned',
            count: 5,
            percentage: '41.67',
          },
          {
            statusId: 3,
            statusName: 'research completed',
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
        data: [],
        message: error,
      };
    });
