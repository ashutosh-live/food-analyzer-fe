export type StringMap = {
  [key: string]: string;
};

export enum SERVICE_STATUS {
  IDLE,
  SUCCESS,
  FAILED,
  INPROGRESS,
}

export enum GRID_FILTER_TYPE {
  SEARCH = 'SEARCH',
  SELECT = 'SELECT',
  DATE = 'DATE',
}

export enum GRID_COLUMN_TYPE {
  TEXT = 'TEXT',
  DATE = 'DATE',
  CUSTOM = 'CUSTOM',
}

export type GridFilter = {
  id: string;
  type: GRID_FILTER_TYPE;
  label: string;
  values?: {
    id: string;
    label: string;
  }[];
};

export type GridSelectFilterOptions = {
  [key: string]: {
    values: {
      id: string;
      label: string;
    }[];
  };
};

export type GridHeader = {
  label: string;
  columnType: GRID_COLUMN_TYPE;
  sortKey?: string;
};

export type GridHeaderMap = {
  [key: string]: GridHeader;
};

export type GridSettings = {
  stylesMap: StringMap;
  gridHeaderMap: GridHeaderMap;
  filterList: GridFilter[];
};

export type GridData = {
  headerKeyList: string[];
  filterOptionsMap: GridSelectFilterOptions;
  page: number | undefined;
  totalRows: number;
  rowList: any[];
};
