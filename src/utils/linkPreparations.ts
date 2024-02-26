import { GRID_COLUMN_TYPE, GRID_FILTER_TYPE, GridSettings } from './types';

export const EXTRACTIONS_GRID_SETTINGS: GridSettings = {
  dataGridID: 'extractions-data-grid',
  dataGridClass: 'extractions-data-grid',
  stylesMap: {
    currentStatus_Completed: 'btn-complete',
    currentStatus_Pending: 'btn-pending',
    currentStatus_Unassigned: 'btn-unassigned',
  },
  filterList: [
    {
      id: 'commonName',
      label: 'Common Name',
      type: GRID_FILTER_TYPE.SEARCH,
    },
    {
      id: 'plantForm',
      label: 'Plant Form',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'plantPart',
      label: 'Plant Part',
      type: GRID_FILTER_TYPE.SELECT,
    },
  ],
  gridHeaderMap: {
    commonName: {
      label: 'Plant Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    plantPart: {
      label: 'Plant Part',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    plantSubPart: {
      label: 'Sub Part',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    plantForm: {
      label: 'Form',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    preparation: {
      label: 'Preparation',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'commonName',
    'plantPart',
    'plantSubPart',
    'plantForm',
    'preparation',
  ],
};
