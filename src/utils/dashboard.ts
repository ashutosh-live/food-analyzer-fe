
import { LIMIT, ROLES } from './constants';
import {
  GRID_COLUMN_TYPE,
  GRID_FILTER_TYPE,
  GridSettings,
} from './types';


export const VECTOR_GRID_SETTINGS: GridSettings = {
  dataGridID: 'additive-assignment-dashboard-data-grid',
  dataGridClass: 'additive-dashboard-data-grid-admin',
  limit: LIMIT,
  filterList: [

  ],
  gridHeaderMap: {
    name: {
      label: 'Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    vendor: {
      label: 'Vendor',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    plasmidType: {
      label: 'Plasmid Type',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    cloningMethod: {
      label: 'Cloning Method',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    size: {
      label: 'Size',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    genBank: {
      label: 'Gen Bank',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    stable: {
      label: 'Stable',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    constitutive: {
      label: 'Constitutive',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
    },
    viral: {
      label: 'Viral',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
    },
  },
  headerKeyList: [
    'name',
    'vendor',
    'plasmidType',
    'cloningMethod',
    'size',
    'genBank',
    'stable',
    'constitutive',
    'viral',
  ],
};

export const MICROB_STRAIN_GRID_SETTINGS: GridSettings = {
  dataGridID: 'additive-assignment-dashboard-data-grid',
  dataGridClass: 'additive-dashboard-data-grid-admin',
  limit: LIMIT,
  filterList: [

  ],
  gridHeaderMap: {
    title: {
      label: 'Title',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    tissue: {
      label: 'Tissue',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    diseases: {
      label: 'Diseases',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    deposited: {
      label: 'Deposited',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    typeStrain: {
      label: 'Type Strain',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    description: {
      label: 'Description',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    Applications: {
      label: 'Applications',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'title',
    'tissue',
    'diseases',
    'deposited',
    'typeStrain',
    'description',
    'Applications'
  ],
};
