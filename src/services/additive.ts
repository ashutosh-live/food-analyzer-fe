import { fetcher } from '.';

export const additiveDashboardCount = () =>
  fetcher(`/additives/get-additive-count`, {
    method: 'GET',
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
        code: 'ADDITIVE033',
        message: 'Additive Count display Successfully.',
        data: [
          {
            statusId: 1,
            statusName: 'unassigned',
            count: 32,
            percentage: '41.67',
          },
          {
            statusId: 3,
            statusName: 'research completed',
            count: 19,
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

export const additivesFilterOptions = () => {
  const data = require('../mock-data/additivesGridFilterOptions.json');
  return { status: true, ...data };
};

// export const additivesFilterOptions = () =>
//   fetcher(`/plants/filters-list`, {
//     method: 'GET',
//   })
//     .then((response) => response.json())
//     .then((data) => data)
//     .catch((error) => {
//       console.error('Error:', error);
//       return {
//         status: false,
//         data: [],
//         message: error,
//       };
//     });

export const additivesGridData = (filters: []) => {
  const data = require('../mock-data/additivesGridData.json');
  console.log(filters);
  return { status: true, ...data };
};
// export const additivesGridData = (filters: []) =>
//   fetcher(`/plants/get-plant-list`, {
//     method: 'POST',
//     body: JSON.stringify(filters),
//   })
//     .then((response) => response.json())
//     .then((data) => data)
//     .catch((error) => {
//       console.error('Error:', error);
//       return {
//         status: false,
//         data: [],
//         message: error,
//       };
//     });
