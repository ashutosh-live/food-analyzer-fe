export type StringMap = {
  [key: string]: string;
};

export enum SERVICE_STATUS {
  IDLE,
  SUCCESS,
  FAILED,
  INPROGRESS,
}

export enum IMAGE_CATEGORY {
  AVATAR64 = 'AVATAR64',
  AVATAR128 = 'AVATAR128',
  AVATAR256 = 'AVATAR256',
  OTHERS = 'OTHERS',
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

export type GridCell = {
  id?: string;
  avatar?: string;
  label?: string;
  date?: number;
  dateFormat?: string;
};

export type GridData = {
  headerKeyList: string[];
  filterOptionsMap: GridSelectFilterOptions;
  page: number | undefined;
  totalRowCount: number;
  rowList: {
    [key: string]:
      | {
          value: GridCell;
        }
      | string
      | number;
  }[];
};
