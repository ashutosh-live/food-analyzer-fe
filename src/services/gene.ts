import { fetcherPython } from '.';

export const getGeneIds = (geneId: number | string) =>
  fetcherPython(`gene?term=${geneId}`, {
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
    export const getProteinIds = (geneId: number | string) =>
    fetcherPython(`protein?term=${geneId}`, {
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
export const getGeneDetails = (geneId: number | string) =>
  fetcherPython(`gene?geneId=${geneId}`, {
    method: 'POST',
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
export const getfastaData = (nucleotideId: number | string) =>
  fetcherPython(`fasta?nucleotide_id=${nucleotideId}`, {
    method: 'POST',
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

