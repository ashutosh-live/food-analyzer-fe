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
export const getProductCategoriesLookUp = () => {
  const data = require('../mock-data/productCategoryLookUp.json');
  return { status: true, ...data };
};

export const getFoodCategoriesLookUp = () => {
  const data = require('../mock-data/foodCategoryLookUp.json');
  return { status: true, ...data };
};