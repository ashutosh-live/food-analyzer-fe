import { fetcher } from '.';

export const getSmartSearchData = (params: object) =>
  fetcher(`/versionCode/get-smart-search/`, {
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

  export const getSmartSearchDataByAgent = (params: object, aiAgentString: string) =>
  fetcher(`/versionCode/get-smart-search/`+aiAgentString, {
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

export const getSummarize = (params: object) =>
  fetcher(`/versionCode/summarize/`, {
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

  export const getSearchTerms = (params: object, aiAgentString: string) =>
  fetcher(`/versionCode/get-search-term/`, {
    method: 'GET' })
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


  export const getSummarizeResults = (params: object) =>
  fetcher(`/versionCode/get-summarize-results/`, {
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