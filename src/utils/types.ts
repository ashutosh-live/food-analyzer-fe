import { FC } from 'react';

// FE MAPPING
export enum SERVICE_STATUS {
  IDLE,
  SUCCESS,
  FAILED,
  INPROGRESS,
}

// FE MAPPING
export enum IMAGE_CATEGORY {
  AVATAR64 = 'AVATAR64',
  AVATAR128 = 'AVATAR128',
  AVATAR256 = 'AVATAR256',
  OTHERS = 'OTHERS',
}

// FE MAPPING
export enum GRID_FILTER_TYPE {
  SEARCH = 'SEARCH',
  SELECT = 'SELECT',
  DATE = 'DATE',
}

// FE MAPPING
export enum GRID_COLUMN_TYPE {
  TEXT = 'TEXT',
  DATE = 'DATE',
  CUSTOM = 'CUSTOM',
}

export type UserDateCellProps = FC<{ cellData: GridCell; dateFormat: string }>;

// BE MAPPING
export type GridFilterOptions = {
  id: string | number;
  label: string;
}[];

// FE MAPPING
export type GridFilter = {
  id: string;
  type: GRID_FILTER_TYPE;
  label: string;
  options?: GridFilterOptions; //BE MAPPING
};

// BE MAPPING
export type GridFilterOptionsMap = Record<
  string,
  {
    options: GridFilterOptions;
  }
>;

// FE MAPPING
export type GridHeader = {
  label: string;
  columnType: GRID_COLUMN_TYPE;
  sortKey?: string;
};

// BE MAPPING
export interface GridCell {
  avatar?: string;
  label?: string;
  date?: number;
}

// BE MAPPING
export type GridRow = {
  id: string | number;
  data: Record<string, GridCell>;
};

// FE MAPPING
export type GridSettings = {
  stylesMap: Record<string, string>;
  gridHeaderMap: Record<string, GridHeader>;
  filterList: GridFilter[];
  headerKeyList: string[];
};

// BE MAPPING
export type GridData = {
  filterOptionsMap: GridFilterOptionsMap;
  page: number | undefined;
  totalResultCount: number;
  rowList: GridRow[];
};

export interface PlantData {
  id: number;
  commonName: string;
  family: string;
  edibleRating: string;
  use: string;
  edibleParts: string;
  plantLocation: string;
  plantPart: string;
  scientificName: string;
  foodGroup: string;
  remarks: string;
  comments: string;
  sourceDatabase: string;
  sourceDatabase_id: number;
  status: number;
  species: string;
  genus: string;
  createdAt: number;
  createdBy: number;
  updatedAt: number;
  updatedBy: number;
}

export type TabPaneSettings = {
  ID: string;
  LABELS: string[];
  COMPONENT: FC<{ tabID: string }>;
}[];
