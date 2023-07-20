import { GRID_COLUMN_TYPE, GridSettings } from './types';

export const DAILY_REPORT_GRID_SETTINGS: GridSettings = {
  dataGridID: 'daily-report-data-grid',
  dataGridClass: 'daily-report-data-grid',
  gridHeaderMap: {
    reportingDate: {
      label: 'Reporting Date',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    userName: {
      label: 'User Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    category: {
      label: 'Category',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    reviewed: {
      label: 'Reviewed Count',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    reviewApproved: {
      label: 'Reviewed Approved Count',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'reportingDate',
    'userName',
    'category',
    'reviewed',
    'reviewApproved',
  ],
};
export const WEEKLY_ENERGY_DRINK_GRID_SETTINGS: GridSettings = {
  dataGridID: 'weekly-energy-drink-report-data-grid',
  dataGridClass: 'weekly-energy-drink-report-data-grid',
  gridHeaderMap: {
    replacementId: {
      label: 'Replacement Id',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    replacementType: {
      label: 'replacement Type',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    additiveName: {
      label: 'Additive Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    functionality: {
      label: 'Functionality',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    plantName: {
      label: 'Plant Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    plantPart: {
      label: 'Plant Part',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    plantForm: {
      label: 'Plant Form',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    source: {
      label: 'Source',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    sourceLink: {
      label: 'Source Link',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    explanation: {
      label: 'Explanation',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    bioActiveCompounds: {
      label: 'Bio Active Compounds',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    comment: {
      label: 'Comments',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'replacementId',
    'additiveName',
    'plantName',
    'plantPart',
    'plantForm',
    'functionality',
    'sourceLink',
    'explanation',
    'bioActiveCompounds',
    'comment',
  ],
};

export const DAILY_FORMULATION_GRID_SETTINGS: GridSettings = {
  dataGridID: 'daily-formulation-report-data-grid',
  dataGridClass: 'daily-formulation-report-data-grid',
  gridHeaderMap: {
    productName: {
      label: 'Product Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    formulationName: {
      label: 'Formulation Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    userName: {
      label: 'User Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    userEmail: {
      label: 'Email',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    phone: {
      label: 'Phone',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    replacementGroup: {
      label: 'Replacement Group',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'productName',
    'formulationName',
    'userName',
    'userEmail',
    'phone',
    'replacementGroup',
  ],
};
