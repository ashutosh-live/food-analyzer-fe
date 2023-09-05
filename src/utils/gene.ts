import { GRID_COLUMN_TYPE, GridSettings } from './types';

export const GENE_IDS_GRID_SETTINGS: GridSettings = {
  dataGridID: 'gene-data-grid',
  dataGridClass: 'gene-data-grid',
  limit: 5000000,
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

export type GeneDetails =
  | {
      geneCommonName: string;
      geneDesc: string;
      geneScientificName: string;
      geneSymbol: string;
      nucleotide_id: string;
    }
  | Record<string, never>;

export type FastaDetails =
  | {
      nucleotide_desc: string;
      fasta_length: string;
      fasta: string;
    }
  | Record<string, never>;
