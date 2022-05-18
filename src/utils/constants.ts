// APP TEXT
// PAGES TITLE

// UI CONSTANTS
export const DRAWER_WIDTH = 240;

interface Map {
  [key: string]: string;
}

export enum SERVICE_STATUS {
  IDLE,
  SUCCESS,
  FAILED,
  INPROGRESS,
}

export const PATH_TITLE_MAP: Map = {
  '/plants-dashboard': 'Plants Dashboard',
  '/plants-reviews': 'Plants Reviews',
  '/additives-dashboard': 'Additives Dashboard',
  '/additives-reviews': 'Additives Reviews',
};

export const TASK_STATUS_LIST = [
  { ID: 1, STATUS: 'Unassigned', TYPE: '' },
  { ID: 2, STATUS: 'Research Pending', TYPE: 'researchPending' },
  { ID: 3, STATUS: 'Research Completed', TYPE: 'researchComplete' },
  { ID: 9, STATUS: 'Rework Pending', TYPE: 'reworkPending' },
];
