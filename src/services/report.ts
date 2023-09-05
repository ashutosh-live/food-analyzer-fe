import { fetcher, fetcherPython } from '.';
import { ReportTypeFilter } from '../utils/types';

export const getReportTypes = () =>
  fetcher(`/report/report-list`, {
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
export const getReportGridData = (reportReportTypeFilter: ReportTypeFilter) =>
  fetcher(`/report/get-report`, {
    method: 'POST',
    body: JSON.stringify(reportReportTypeFilter),
  })
    .then((response) => {
      console.log(response);
      return response.json();
    })
    .then((data) => data)
    .catch((error) => {
      console.error('Error:', error);
      return {
        status: false,
        data: [],
        message: error,
      };
    });
export const getGeneIds = (geneId: number | string) =>
  fetcherPython(`?term=${geneId}`, {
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
