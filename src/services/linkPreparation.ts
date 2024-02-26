import { add } from 'lodash';
import { fetcher } from '.';
import { filter } from 'underscore';

export const preparationsFilterOptions = () =>
  fetcher(`/plants/extraction-filters-list`, {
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

export const preparationsGridData = (filters) =>
  fetcher(`/plants/get-extractions-list`, {
    method: 'POST',
    body: JSON.stringify(filters),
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
export const saveLinkPreparation = (
  additiveId: number,
  plantExtractionId: number
) =>
  fetcher(`/additives/link-extraction-to-additive`, {
    method: 'POST',
    body: JSON.stringify({
      additiveId: additiveId,
      plantExtractionId: plantExtractionId,
    }),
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
