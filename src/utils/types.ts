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
  default?: boolean;
}[];

// FE MAPPING
export type GridFilter = {
  id: string;
  type: GRID_FILTER_TYPE;
  label: string;
  iconMap?: Record<string, string>;
  options?: GridFilterOptions; //BE MAPPING
  role?: string[];
  setDefaultOption?: boolean;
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
  toolTip?: LookUp[];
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
  showTitle?: boolean;
  title?: string;
};

// BE MAPPING
export type GridData =
  | {
      page: number;
      totalResultCount: number;
      rowList: GeneGridRow[];
      reportSlug?: string;
      startDate?: number;
      endDate?: number;
    }
  | Record<string, never>;

export type GeneGridRow = {
  id: number;
  description: string;
  location: string;
  aliases: string;
};
export type ProteinGridData =
  | {
      page: number;
      totalResultCount: number;
      rowList: ProteinGridRow[];
      reportSlug?: string;
      startDate?: number;
      endDate?: number;
    }
  | Record<string, never>;
export type ProteinGridRow = {
  id: string;
  gi: string;
  accessionVersion: string;
  title: string;
};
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
      readOnly?: boolean;
      functionality?: number;
      data?: any;
    }>
  >;
}[];
export type AdditiveTabPaneSettings = {
  ID: string;
  LABELS: string[];
  PROPERTIES?: ComponentProps[];
  IS_ANIMAL_BASED?: number;
  IS_ULTRA_BASED?: number;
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

export type AdditiveTaskFormData = {
  dueDate: Date | number;
  assignedTo: LookUp;
  foodCategory: [];
  workStatus: LookUp;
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

export type AssignAdditiveTask = {
  dueDate?: Date | number;
  assignedTo: number | string;
  workStatus?: number | string;
  foodCategory?: number | string;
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

export type LabSampleType = {
  labSampleId: number | string;
  sampleNo: number | string;
  plantPart: number;
  plantForm: number;
  plantSubPart: number;
  preparation: string;
  supplierId: number;
  plantId: number | string;
  geographicalArea: number;
  sampleSheet?: string;
  sampleSheetPath?: string;
};

export type AddLabSampleType = {
  sampleNo: number | string;
  plantPart: number;
  plantForm: number;
  plantSubPart: number;
  preparation: string;
  supplierId: number;
  geographicalArea: number;
  plantId: number | string;
};

export type UpdateLabSampleType = {
  labSampleId: number | string;
  sampleNo: number | string;
  plantPart: number;
  plantForm: number;
  plantSubPart: number;
  preparation: string;
  supplierId: number;
  geographicalArea: number;
  labValidation: LabValidationUpdateType;
};

export type PhType = {
  concentration: number;
  sampleWeight: number;
  volumeMakeUp: number;
  pH: number;
  phMeter: string;
};
export type GeneralType = {
  solubility: number;
  grixValue: number;
  color: number;
  titratableAcidity: number;
  waterActivity: number;
  COA: boolean;
};

export type DsgType = {
  w0: number;
  w1: number;
  w2: number;
  dsg: number;
  balance: string;
};
export type InventoryData = {
  dataId: string;
  price: number | string;
  priceUnit: string;
  quantity: number | string;
  quantityUnit: string;
  orderDate?: number | string | Date;
  sampleOriginalDocument?: string;
  sampleDocument?: string;
  savedInDb?: boolean;
  stockQuantity?: number;
  forumationId?: number | string;
  description?: string;
  inventoryFlag: string;
};
export type InventoryType = {
  inventoryData: InventoryData[];
  totalQuantity: number;
};

export type BulkDensityType = {
  weight: number;
  volume: number;
  bd: number;
  balance: string;
};

export type WhcType = {
  w0_1: number;
  w1_1: number;
  w2_1: number;
  whc_1: number;
  w0_2: number;
  w1_2: number;
  w2_2: number;
  whc_2: number;
  whc: number;
  balance: string;
  centrifuge: string;
};

export type OhcType = {
  w0_1: number;
  w1_1: number;
  w2_1: number;
  ohc_1: number;
  w0_2: number;
  w1_2: number;
  w2_2: number;
  ohc_2: number;
  ohc: number;
  balance: string;
  centrifuge: string;
};

export type FcType = {
  v0_1: number;
  v1_1: number;
  fc_1: number;
  v0_2: number;
  v1_2: number;
  fc_2: number;
  fc: number;
  balance: string;
  equipment: string;
};

export type FsType = {
  v0_1: number;
  v1_1: number;
  v2_1: number;
  fs_1: number;
  v0_2: number;
  v1_2: number;
  v2_2: number;
  fs_2: number;
  fs: number;
  balance: string;
  equipment: string;
};

export type LgcType = {
  weight: number;
  volumeMakeUp: number;
  lgc: number;
  balance: string;
  waterbath: string;
};

export type MoistureType = {
  e0: number;
  e1: number;
  e2: number;
  moisture: number;
  balance: string;
  Oven: string;
};

export type ESType = {
  totalVolume: number;
  waterLayerVolume: number;
  oilLayerVolume: number;
  emulsionVolume: number;
  ES: number;
  balance: string;
  mixer: string;
};

export type ECType = {
  totalVolume: number;
  waterLayerVolume: number;
  oilLayerVolume: number;
  emulsionVolume: number;
  EC: number;
  balance: string;
  mixer: string;
};

export type ValidationInfoModalDataType = {
  labValidationId: number;
  labSample: LabSampleType;
  observationInputs: {
    general: GeneralType;
    ph: PhType;
    ohc: OhcType;
    fc: FcType;
    fs: FsType;
    lgc: LgcType;
    dsg: DsgType;
    bd: BulkDensityType;
    moisture: MoistureType;
    whc: WhcType;
    es: ESType;
    ec: ECType;
    inventory: InventoryType;
    nutritional: NutritionalType;
  };
};

export type LabValidationResponseType = {
  id: number;
  ph: number;
  ohc: number;
  dsg: number;
  whc: number;
  bd: number;
  fc: number;
  fs: number;
  lgc: number;
  moisture: number;
  es: number;
  ec: number;
  totalQuantity: number;
  analysis_status: number;
  disposal_status: number;
  created_at: string | undefined;
  created_by: number | undefined;
  updated_at: string | undefined;
  updated_by: number | undefined;
  observation_inputs: {
    general: GeneralType;
    ph: PhType;
    ohc: OhcType;
    fc: FcType;
    fs: FsType;
    lgc: LgcType;
    dsg: DsgType;
    bd: BulkDensityType;
    moisture: MoistureType;
    whc: WhcType;
    es: ESType;
    ec: ECType;
    inventory: InventoryType;
    nutritional: NutritionalType;
  };
};

export type LabValidationUpdateType = {
  id: number;
  ph: number;
  ohc: number;
  dsg: number;
  whc: number;
  bd: number;
  fc: number;
  fs: number;
  lgc: number;
  moisture: number;
  es: number;
  ec: number;
  totalQuantity: number;
  analysis_status: number;
  disposal_status: number;
  observation_inputs: {
    general: GeneralType;
    ph: PhType;
    ohc: OhcType;
    fc: FcType;
    fs: FsType;
    lgc: LgcType;
    dsg: DsgType;
    bd: BulkDensityType;
    moisture: MoistureType;
    whc: WhcType;
    es: ESType;
    ec: ECType;
    inventory: InventoryType;
    nutritional: NutritionalType;
  };
};

export type LabSampleValidationApiResponseType = {
  id: number;
  data: {
    labSampleInfo: AddLabSampleType;
    labValidation: LabValidationResponseType;
    ph: any;
    ohc: any;
    fc: any;
    fs: any;
    lgc: any;
    dsg: any;
    bd: any;
    moisture: any;
    whc: any;
    es: any;
    ec: any;
    totalQuantity: any;
    sampleNo: any;
    plantPart: any;
    plantForm: any;
    plantSubPart: any;
    preparation: any;
    supplier: any;
  };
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
  isApproved: number;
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
export type LeftPaneSettings = {
  ID: string;
  LABEL: string;
}[];

export type WorkStatusData = {
  workStatus: number;
  comment: string;
  additiveId: number;
};
export type ReportTypeFilter = {
  reportType: string;
  startDate: string | number | any;
  endDate: string | number | any;
  toResearchStage: LookUp[] | number[];
  fromResearchStage: number | string;
};
export type SampleSheetData = {
  additiveId: number;
  sampleSheetId: number;
  sampleSheetType: number;
  fileName: string;
  filePath: string;
};
export type ProductCategoryLookUp = {
  dataId: number | string;
  value: number | string;
  status: number | string;
  comment: string;
  categoryError?: string;
  statusError?: string;
};
export type FoodCategoryLookUp = {
  dataId: number | string;
  value: number | string;
  status: number | string;
  comment: string;
  categoryError?: string;
  statusError?: string;
};
export type NutritionalType = {
  calories: number | string;
  proteins: number | string;
  totalFat: number | string;
  carbohydrates: number | string;
  fiber: number | string;
  sodium: number | string;
  saturatedFats: number | string;
  transFats: number | string;
  sugar: number | string;
  calcium: number | string;
  iron: number | string;
  potassium: number | string;
  vitaminA: number | string;
  vitaminC: number | string;
  thiamin: number | string;
  riboflavin: number | string;
  niacin: number | string;
  vitaminD: number | string;
  vitaminB12: number | string;
  nutritionalSource: number | string;
  monounsaturatedFats: number | string;
  polyunsaturatedFats: number | string;
  cholesterol: number | string;
  sugarAlcohols: number | string;
  netCarbohydrates: number | string;
  addedSugars: number | string;
  nutriSourceLink: string;
};
export type AdditiveFunctionalityMapping = Record<
  string,
  AdditiveFunctionalityField[]
>;
export type AdditiveFunctionalityField = {
  ID: string;
  Label: string;
  AbsoluteValue: string;
  Unit: string;
  Min: string;
  Max: string;
  highlight: boolean;
  filter: boolean;
};
export type AdditiveSuggestionFilters = Record<
  string,
  {
    min: string;
    max: string;
  }
>;
export type LinkedPreparation = {
  preparationId: number;
  plantName: string;
  plantPart: string;
  plantSubPart: string;
  plantForm: string;
  preparation: string;
  plantImage?: string;
  plantId?: number | string;
};
export type ReplacementComments = {
  comment: string;
  addedBy: string;
  addedOn: string;
}[];
