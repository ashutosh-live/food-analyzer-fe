import { GRID_FILTER_TYPE, GRID_COLUMN_TYPE, GridSettings } from './types';

// APP TEXT
// PAGES TITLE

// UI CONSTANTS
export const DRAWER_WIDTH = 240;
export const DEFAULT_DATE_FORMAT = 'dd-MM-yyyy';

export const PATH_TITLE_MAP: Record<string, string> = {
  '/plants-dashboard': 'Plants Dashboard',
  '/plants-reviews': 'Plants Reviews',
  '/additives-dashboard': 'Additives Dashboard',
  '/additives-reviews': 'Additives Reviews',
};

export const TASK_STATUS_LIST = [
  {
    ID: 1,
    STATUS: 'Unassigned',
    TYPE: '',
    ICON: 'unassigned.svg',
  },
  {
    ID: 2,
    STATUS: 'Research Pending',
    TYPE: 'researchPending',
    ICON: 'research-pending.svg',
  },
  {
    ID: 3,
    STATUS: 'Research Completed',
    TYPE: 'researchComplete',
    ICON: 'research-completed.svg',
  },
  {
    ID: 9,
    STATUS: 'Rework Pending',
    TYPE: 'reworkPending',
    ICON: 'rework-pending.svg',
  },
];

// stylesMap :: Style Maps IDs can be:
// 1. For any filters: f_(FilterID)
// 2. For any filter's options: f_(FilterID)_(OptionLabel)
// 3. For any table's headers: (ColumnHeaderID)
// 4. For any table's cell: (ColumnHeaderID)_(CellLabel)
// Some Samples:
// f_assignedTo_Tulika: 'test1',
// 'sourceDatabase_Plants Usfda': 'test1',
// f_assignedTo: 'test2',
// assignedTo: 'test2',

export const PLANT_GRID_SETTINGS: GridSettings = {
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
      id: 'scientificName',
      label: 'Scientific Name',
      type: GRID_FILTER_TYPE.SEARCH,
    },
    {
      id: 'currentStatus',
      label: 'Status',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'assignedTo',
      label: 'Assigned To',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'assignedPeriod',
      label: 'Assigned Period',
      type: GRID_FILTER_TYPE.DATE,
    },
    {
      id: 'lastUpdatedBy',
      label: 'Last Updated By',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'lastUpdatedPeriod',
      label: 'Last Updated Period',
      type: GRID_FILTER_TYPE.DATE,
    },
    {
      id: 'dueDate',
      label: 'Due Date',
      type: GRID_FILTER_TYPE.DATE,
    },
    {
      id: 'sourceDatabase',
      label: 'Source',
      type: GRID_FILTER_TYPE.SELECT,
    },
  ],
  gridHeaderMap: {
    commonName: {
      label: 'Common Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    scientificName: {
      label: 'Scientific Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    currentStatus: {
      label: 'Current Status',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    assignedTo: {
      label: 'Assigned To',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
      sortKey: 'assignedTo',
    },
    lastUpdatedBy: {
      label: 'Last Updated By',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
      sortKey: 'assignedTo',
    },
    dueDate: {
      label: 'Due Date',
      columnType: GRID_COLUMN_TYPE.DATE,
    },
    currentComment: {
      label: 'Current Comment',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    sourceDatabase: {
      label: 'Source Database',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'commonName',
    'scientificName',
    'currentStatus',
    'assignedTo',
    'lastUpdatedBy',
    'dueDate',
    'currentComment',
    'sourceDatabase',
  ],
};
