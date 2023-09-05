import { GRID_COLUMN_TYPE, GridSettings } from './types';

export const GENE_IDS_GRID_SETTINGS: GridSettings = {
  dataGridID: 'gene-data-grid',
  dataGridClass: 'gene-data-grid',
  limit: 500,
  stylesMap: {},
  rowSelectSettingList: [],
  filterList: [],
  gridHeaderMap: {
    geneId: {
      label: 'Gene Ids',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: ['geneId'],
};
