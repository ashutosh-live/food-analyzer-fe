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

export enum SORT_ORDER {
  ASC = 'ASC',
  DESC = 'DESC',
  NONE = 'NONE',
}

// [IMPORTANT]: FILTER can be used for grid top filters as well as on select row setting options.
// FE MAPPING
export enum GRID_FILTER_TYPE {
  SEARCH = 'SEARCH',
  SELECT = 'SELECT',
  DATE = 'DATE',
  TEXT = 'TEXT', //TEXT was created to use for selected row popover save feature.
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
  iconMap?: Record<string, string>;
  options?: GridFilterOptions; //BE MAPPING
  role?: string[];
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
  sortable?: boolean;
  role?: string[];
};

// BE MAPPING
export type GridCell = {
  avatar?: string;
  label?: string;
  date?: number;
  id?: string | number;
  value?: string | number;
};

// BE MAPPING
export type GridRow = {
  id: string | number;
  active?: boolean;
  data: Record<string, GridCell>;
};

// FE MAPPING
export type GridSettings = {
  clearSettingsOnReload?: boolean;
  dataGridID: string;
  dataGridClass?: string;
  headerKeyList: string[];
  gridHeaderMap: Record<string, GridHeader>;
  stylesMap?: Record<string, string>;
  limit?: number;
  dateFormat?: string;
  paginationLimit?: number;
  showResult?: boolean;
  filterList?: GridFilter[];
  rowSelectSettingList?: GridFilter[];
};

// BE MAPPING
export type GridData =
  | {
      page: number;
      totalResultCount: number;
      rowList: GridRow[];
    }
  | Record<string, never>;

export type ImageData = {
  imageId: number;
  default: number;
  fileName: string;
  filePath: string;
};
export type PlantData = {
  id: number;
  commonName: string;
  scientificName: string;
  edibleUse: string;
  edibleParts: string;
  family: string;
  remarks: string;
  comment: string;
  status: number;
  plantsImages: ImageData[];
  currentStatus: number;
  isOriginal: string;
  otherPlants: object[];
};

export type PlantFunctionality = {
  functionality: number;
  explanation?: string;
  bioActiveCompounds?: string;
  plantPart: number;
  source?: number;
  sourceLink?: string;
  comment?: string;
  plantId?: number;
};

export type PlantExtraction = {
  plantPart: number;
  plantForm: number;
  preparation: string;
  plantId: number | string;
};
export type ComponentProps = {
  ID: string;
  DbName: string;
  Label: string;
  Type: string;
  ReadOnly?: boolean;
  ClassName?: string;
  Required?: boolean;
};

export type TabPaneSettings = {
  ID: string;
  LABELS: string[];
  PROPERTIES: ComponentProps[];
  COMPONENT: Record<
    string,
    FC<{
      tabID: string;
      tabProps: ComponentProps[];
      dataId: number;
      plantExtractionId: number;
    }>
  >;
}[];

export type TaskScoreDetail = {
  statusId: number;
  statusName: string;
  count: number;
  percentage: string | number;
};
export type RoleScoreDetail = {
  roleId: number;
  roleName: string;
  count: number;
  percentage: string | number;
};

export type LookUp = {
  value: number | string;
  label: string;
  className?: string;
};

export type PlantPartLookUp = {
  value: number | string;
  label: string;
  forms: LookUp[];
  subParts: LookUp[];
};

export type TaskFormData = {
  dueDate: Date | number;
  assignedTo: LookUp;
  stage: LookUp;
  comment: '';
  selectedRows: [];
};

export type CreatePlantTask = {
  dueDate: Date | number;
  assignedTo: number;
  stage: number;
  comment: '';
  plantId: [];
};

export type AdditiveData = {
  additiveId: number;
  additiveName: string;
  productCategoryId: number;
  productCategoryName: string;
  foodCategoryId: number;
  foodCategoryName: string;
  functionalityId: number;
  functionalityName: string;
  eNumber?: number;
  synonyms?: string;
  maxLevel?: string;
  comments?: string;
  remarks?: string;
};

export type CreateAdditiveTask = {
  dueDate?: Date | number;
  assignedTo?: number | string;
  stage?: number | string;
  comment?: '';
  additiveId: number | string;
};
export type ErrorOject = {
  location: string;
  msg: string;
  param: string;
  value: string | number;
};
export type AddtiveSynonymData = {
  synonyms: string;
  language: number[];
};
export type UserDetails = {
  id?: number;
  email?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  address?: string;
  avatar?: string;
  roleIds?: number[];
  token?: string;
  status?: number;
};
export type UserStatusData = {
  status: LookUp;
  selectedRows: [];
};
export type UpdateUserStatus = {
  status: number;
  userId: number;
};
export type ReplacementData = {
  groupName: string;
  groupData: GroupData[];
  replacement: string;
  additiveId: string;
  functionalityId: number;
};
export type GroupData = {
  checked: boolean;
  percent: number;
  extractionId: number;
};
export type ReplacementGroupLog = {
  id: number | string;
  editForm: boolean;
  loading: boolean;
  commentError: string;
  commentState: string;
  additiveId: number | string;
  additiveReplacementGroupId: number | string;
  replacementGroupLogId: number | string;
  comment: string;
  tags: string[];
  newDocuments: File[];
  existingDocuments: ReplacementGroupLogsFiles[];
  existingDocumentDeletedIds: number[];
  documentsError: string;
  additiveReplacementGroupLogsFiles: ReplacementGroupLogsFiles[];
  additiveReplacementGroupLogsTags: ReplacementGroupLogsTags[];
  isApproved: boolean;
};

export type ReplacementGroupLogsFiles = {
  id: number;
  replacementGroupLogId: number;
  file: string;
};

export type ReplacementGroupLogsTags = {
  id: number;
  replacementGroupLogId: number;
  tag: string;
};
export interface ReactMultiSelectInterface {
  target: {
    name: string | null;
    value: string[];
  };
}
export type UploadedDocumentViewPropInterface = {
  existingDocuments: ReplacementGroupLogsFiles[] | null;
  newDocuments?: File[];
  removeDocument: (key: number, newDocument?: boolean) => void;
  disabled: boolean;
  deletedIds?: number[];
};

export type ReplacementTagData = {
  additiveId: number;
  plantFunctionalityId: number;
  plantExtractionId: number;
  productCategory: number[];
  foodCategory: number[];
};
