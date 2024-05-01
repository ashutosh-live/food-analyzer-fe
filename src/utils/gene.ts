import { GRID_COLUMN_TYPE, GridSettings } from './types';

export const GENE_IDS_GRID_SETTINGS: GridSettings = {
  dataGridID: 'gene-data-grid',
  dataGridClass: 'gene-data-grid',
  limit: 5000000,
  gridHeaderMap: {
    id: {
      label: 'Gene Id',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    description: {
      label: 'Description',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    location: {
      label: 'Location',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    aliases: {
      label: 'Aliases',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },            
  },
  headerKeyList: ['id','description','location','aliases'],
};
export const PROTEIN_IDS_GRID_SETTINGS: GridSettings = {
  dataGridID: 'gene-data-grid',
  dataGridClass: 'gene-data-grid',
  limit: 50000,
  gridHeaderMap: {
    id: {
      label: 'Protien Id',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    title: {
      label: 'Title',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    gi: {
      label: 'GI',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    accessionVersion: {
      label: 'Accession',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },            
  },
  headerKeyList: ['id','title','gi','accessionVersion'],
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
