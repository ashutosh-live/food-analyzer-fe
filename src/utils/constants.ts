// APP TEXT
// PAGES TITLE

// UI CONSTANTS
import UnassignedIcon from '../assets/unassigned.svg';
import ResearchPendingIcon from '../assets/research-pending.svg';
import ResearchCompletedIcon from '../assets/research-completed.svg';
import ReworkPendingIcon from '../assets/rework-pending.svg';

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
