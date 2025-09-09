import { fetcher,fetcherMl } from '.';

export const getGNPShData = (params: object) =>
  fetcher(`/gnps/find-strains-by-smiles`, {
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

 export const getCompoundData = (params: object) =>
  fetcher(`/strain-search/find-matching-strains`, {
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

 export const getMicrobialData = (params: object) =>
  fetcherMl(`/find_microbial_sources`, {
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

  export const predictMicrobialData = (params: object) =>
  fetcherMl(`/metabolomics/predict/single`, {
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