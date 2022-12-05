import { fetcher } from '.';
import { TaskFormData } from '../utils/types';

export const getSuppliers = () =>
  fetcher(`/suppliers/list`, {
    method: 'GET',
  }).then((response) => response.json())
    .then((data) => {
      console.log(`/suppliers/list`, data);
      return data
    })
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });