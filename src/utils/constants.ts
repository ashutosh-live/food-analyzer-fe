import {
  StringMap,
  GRID_FILTER_TYPE,
  GRID_COLUMN_TYPE,
  GridSettings,
} from './types';

// APP TEXT
// PAGES TITLE

// UI CONSTANTS
import UnassignedIcon from '../assets/unassigned.svg';
import ResearchPendingIcon from '../assets/research-pending.svg';
import ResearchCompletedIcon from '../assets/research-completed.svg';
import ReworkPendingIcon from '../assets/rework-pending.svg';

export const DRAWER_WIDTH = 240;

export const PATH_TITLE_MAP: StringMap = {
  '/plants-dashboard': 'Plants Dashboard',
  '/plants-reviews': 'Plants Reviews',
  '/additives-dashboard': 'Additives Dashboard',
  '/additives-reviews': 'Additives Reviews',
};

export const TASK_STATUS_LIST = [
  { ID: 1, STATUS: 'Unassigned', TYPE: '', ICON: UnassignedIcon },
  {
    ID: 2,
    STATUS: 'Research Pending',
    TYPE: 'researchPending',
    ICON: ResearchPendingIcon,
  },
  {
    ID: 3,
    STATUS: 'Research Completed',
    TYPE: 'researchComplete',
    ICON: ResearchCompletedIcon,
  },
  {
    ID: 9,
    STATUS: 'Rework Pending',
    TYPE: 'reworkPending',
    ICON: ReworkPendingIcon,
  },
];

export const PLANT_GRID_SETTINGS: GridSettings = {
  stylesMap: {
    sampleID: 'scssClass',
  },
  filterList: [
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
      id: 'sourceDataBase',
      label: 'Source',
      type: GRID_FILTER_TYPE.SELECT,
    },
  ],
  gridHeaderMap: {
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
    sourceDataBase: {
      label: 'Source Database',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
};
