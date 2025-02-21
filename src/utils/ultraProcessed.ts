import { LIMIT, ROLES } from "./constants";
import { GridSettings, GRID_FILTER_TYPE, GRID_COLUMN_TYPE } from "./types";

// Additive Settings
export const ULTRA_PROCESSSED_GRID_SETTINGS: GridSettings = {
  dataGridID: 'ultra-processed-dashboard-data-grid',
  dataGridClass: 'additive-dashboard-data-grid-admin',
  limit: LIMIT,
  stylesMap: {
    currentStatus_completed: 'btn-complete',
    currentStatus_researchpending: 'research-pending',
    currentStatus_unassigned: 'btn-unassigned',
    currentStatus_researchcompleted: 'btn-complete',
    currentStatus_qualityreviewpending: 'btn-pending',
    currentStatus_qualityreviewcompleted: 'btn-complete',
    currentStatus_supervisorreviewpending: 'btn-pending',
    currentStatus_supervisorreviewcompleted: 'btn-complete',
    currentStatus_reworkpending: 'btn-rework-pending',
    header_additiveName: 'header-additiveName',
    header_foodCategory: 'header-foodCategory',
    header_assignedTo: 'header-assignedTo',
    header_lastUpdatedBy: 'header-lastUpdatedBy',
    header_currentComment: 'header-currentComment',
    header_plantReplacement: 'header-plantReplacement',
    plantReplacement: 'plantReplacement',
  },
  rowSelectSettingList: [
    {
      id: 'status',
      label: 'Change Status',
      type: GRID_FILTER_TYPE.SELECT,
      iconMap: { unSelected: 'status.svg', selected: 'status-green.svg' },
    },
    {
      id: 'assignedTo',
      label: 'Assigned To',
      type: GRID_FILTER_TYPE.SELECT,
      iconMap: {
        unSelected: 'assigned-to.svg',
        selected: 'assigned-to-green.svg',
      },
    },
    {
      id: 'dueDate',
      label: 'Due Date',
      type: GRID_FILTER_TYPE.DATE,
      iconMap: { unSelected: 'calendar.svg', selected: 'calendar-green.svg' },
    },
    {
      id: 'comment',
      label: 'Comment',
      type: GRID_FILTER_TYPE.TEXT,
      iconMap: { unSelected: 'comment.svg', selected: 'comment-green.svg' },
    },
  ],
  filterList: [
    {
      id: 'additiveName',
      label: 'Ingredient Name',
      type: GRID_FILTER_TYPE.SEARCH,
    },
    {
      id: 'enumber',
      label: 'Enumber',
      type: GRID_FILTER_TYPE.SEARCH,
    },
    // {
    //   id: 'productCategory',
    //   label: 'Product Category',
    //   type: GRID_FILTER_TYPE.SELECT,
    // },
    {
      id: 'function',
      label: 'Functionality',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'currentStatus',
      label: 'Current Status',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'assignedTo',
      label: 'Assigned To',
      type: GRID_FILTER_TYPE.SELECT,
      setDefaultOption: true,
    },
    {
      id: 'assignedPeriod',
      label: 'Assigned Period',
      type: GRID_FILTER_TYPE.DATE,
      role: [ROLES.admin, ROLES.supervisor],
    },
    {
      id: 'lastUpdatedBy',
      label: 'Last Updated By',
      type: GRID_FILTER_TYPE.SELECT,
      role: [ROLES.admin, ROLES.supervisor],
    },
    {
      id: 'lastUpdatedPeriod',
      label: 'Last Updated Period',
      type: GRID_FILTER_TYPE.DATE,
      role: [ROLES.admin, ROLES.supervisor],
    },
    {
      id: 'plantReplacement',
      label: 'Replacement Count',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'dueDate',
      label: 'Due Date',
      type: GRID_FILTER_TYPE.DATE,
    },
    {
      id: 'foodCategory',
      label: 'Food Category',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'foodCategoryAssignedTo',
      label: 'Food Category Assigned To',
      type: GRID_FILTER_TYPE.SELECT,
      role: [ROLES.admin, ROLES.supervisor],
    },
    {
      id: 'categoryStatus',
      label: 'Food Category Status',
      type: GRID_FILTER_TYPE.SELECT,
      role: [ROLES.admin, ROLES.supervisor],
    },
    {
      id: 'isAnimalBased',
      label: 'Is Animal Based',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'isUltraprocessed',
      label: 'Is Ultra Processed',
      type: GRID_FILTER_TYPE.SELECT,
    },
  ],
  gridHeaderMap: {
    additiveName: {
      label: 'Ingredient Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    enumber: {
      label: 'enumber',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    currentStatus: {
      label: 'Current Status',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    function: {
      label: 'Function',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    assignedTo: {
      label: 'Assigned To',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
      role: [ROLES.admin, ROLES.supervisor],
    },
    lastUpdatedBy: {
      label: 'Last Updated By',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
      role: [ROLES.admin, ROLES.supervisor],
    },
    dueDate: {
      label: 'Due Date',
      columnType: GRID_COLUMN_TYPE.DATE,
    },
    plantReplacement: {
      label: 'Plant Replacement',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    currentComment: {
      label: 'Current Comment',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    researcher: {
      label: 'Researcher',
      columnType: GRID_COLUMN_TYPE.TEXT,
      role: [ROLES.admin, ROLES.supervisor],
    },
  },
  headerKeyList: [
    'additiveName',
    'enumber',
    // 'productCategory',
    // 'foodCategory',
    'function',
    'currentStatus',
    'assignedTo',
    'lastUpdatedBy',
    'dueDate',
    'currentComment',
    'plantReplacement',
  ],
};
