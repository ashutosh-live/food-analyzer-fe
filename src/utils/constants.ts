import {
  GRID_FILTER_TYPE,
  GRID_COLUMN_TYPE,
  GridSettings,
  TabPaneSettings,
  LookUp,
  LeftPaneSettings,
} from './types';
import {
  PHYSICO_CHEMICAL_PROPERTIES,
  ORGANOLETIC_SENSORY_PROPERTIES,
  NUTRIONAL_PROPERTIES,
  SUSTAINABILITIES_PROPERTIES,
  AYURVEDAS_PROPERTIES,
  TOXICITY_PROPERTIES,
} from './plantProperties';
import {
  ADDITIVE_PHYSICO_CHEMICAL_PROPERTIES,
  ADDITIVE_ORGANOLETIC_SENSORY_PROPERTIES,
  ADDITIVE_DETAILS,
  ANIMAL_INGREDIENT,
  ANIMAL_USE_HEALTH,
  ULTRA_INGREDIENT,
  ULTRA_PROCESSED_HEALTH,
  SUSTAINABILITY,
} from './additiveProperties';
import PlantPropertiesForm from '../components/Plant/PlantPropertiesForm';
import AdditivePropertiesForm from '../components/Additive/AdditivePropertiesForm';
import PlantDetail from '../components/Plant/PlantDetail';

// APP TEXT
// PAGES TITLE

// UI CONSTANTS
export const DEFAULT_DATE_FORMAT = 'dd-MM-yyyy';
export const REPORT_DEFAULT_DATE_FORMAT = 'yyyy-MM-dd';
export const LIMIT = 50;
export const ASSIGNMENT_LIMIT = 150;
export const PLANT_REQUIRED_IMAGES = 10;
export const ROLES = {
  admin: 'admin',
  supervisor: 'supervisor',
  qa: 'qa',
  foodScientist: 'food scientist',
  user: 'user',
  reporting: 'reporting',
};
export const RECORD_NOT_FOUND = 'Record not found';
export const TASK_STATUS = {
  Unassigned: 1,
  Research_Pending: 2,
  Research_Completed: 3,
  Quality_Review_Pending: 4,
  Quality_Review_Completed: 5,
  Supervisor_Review_Pending: 6,
  Supervisor_Review_Completed: 7,
  Completed: 8,
  Rework_Pending: 9,
  Rework_Completed: 10,
};
export const MARK_COMPLETE_ALLOWED = [
  TASK_STATUS.Research_Pending,
  TASK_STATUS.Rework_Pending,
  TASK_STATUS.Quality_Review_Pending,
  TASK_STATUS.Supervisor_Review_Pending,
];
export const TASK_EDIT_PERMISSION = [ROLES.admin, ROLES.supervisor];
export const TASK_REWORK_PERMISSION = [ROLES.admin, ROLES.supervisor];
export const PLANT_LOG_PERMISSION = [ROLES.admin, ROLES.supervisor];
export const ADDITIVE_LOG_PERMISSION = [ROLES.admin, ROLES.supervisor];
export const ADMIN_ROUTE_PERMISSION = [ROLES.admin];
export const REPORT_ROUTE_PERMISSION = [ROLES.admin, ROLES.reporting];
export const GENE_ROUTE_PERMISSION = [ROLES.admin];
export const PATH_TITLE_MAP: Record<string, string> = {
  '/plants': 'Plants Dashboard',
  '/additives': 'Additives Dashboard',
  '/users': 'Users Dashoard',
  '/reports': 'Reports',
};
export const TASK_STATUS_LIST = [
  {
    ID: TASK_STATUS.Unassigned,
    STATUS: 'Unassigned',
    TYPE: '',
    ICON: 'unassigned.svg',
  },
  {
    ID: TASK_STATUS.Research_Pending,
    STATUS: 'Research Pending',
    TYPE: 'researchPending',
    ICON: 'research-pending.svg',
  },
  {
    ID: TASK_STATUS.Research_Completed,
    STATUS: 'Research Completed',
    TYPE: 'researchComplete',
    ICON: 'research-completed.svg',
  },
  {
    ID: TASK_STATUS.Rework_Pending,
    STATUS: 'Rework Pending',
    TYPE: 'reworkPending',
    ICON: 'rework-pending.svg',
  },
];
export const USER_ROLE_LIST = [
  {
    ID: ROLES.foodScientist,
    ROLE: 'Food Scientist',
    TYPE: 'researchPending',
    ICON: 'research-pending.svg',
  },
  {
    ID: ROLES.supervisor,
    ROLE: 'Supervisor',
    TYPE: 'unassigned',
    ICON: 'unassigned.svg',
  },

  {
    ID: ROLES.qa,
    ROLE: 'QA',
    TYPE: 'researchComplete',
    ICON: 'research-completed.svg',
  },
  {
    ID: ROLES.user,
    ROLE: 'User',
    TYPE: 'reworkPending',
    ICON: 'rework-pending.svg',
  },
];
export const USER_STATUS: LookUp[] = [
  { value: 0, label: 'Inactive', className: 'inactive' },
  { value: 1, label: 'Active', className: 'active' },
  { value: 2, label: 'Deleted', className: 'deleted' },
];
export const PLANT_PART_EXCLUDE_IDS = [76]; //Generic Part
export const PLANT_FORM_EXCLUDE_IDS = [18]; //Generic Form
// stylesMap :: Style Maps IDs can be:
// 1. For any filters: f_(FilterID)
//        e.g f_assignedTo: 'test2',
// 2. For any filter's options: f_(FilterID)_(OptionLabel)
//        e.g. f_assignedTo_Tulika: 'test1',
// 3. For any table's headers label: (ColumnHeaderID)
//        e.g. assignedTo: 'test2',
// 4. For any table's cell: (ColumnHeaderID)_(CellLabel)
//        e.g. 'sourceDatabase_Plants Usfda': 'test1',
// 5. For any table's headers: header_(ColumnHeaderID)
//        e.g. 'header_commonName': 'test1',

export const PLANT_GRID_SETTINGS: GridSettings = {
  dataGridID: 'plant-dashboard-data-grid',
  dataGridClass: 'plant-dashboard-data-grid-admin',
  limit: LIMIT,
  stylesMap: {
    currentStatus_completed: 'btn-complete',
    currentStatus_researchpending: 'research-pending',
    currentStatus_unassigned: 'btn-unassigned',
    currentStatus_researchcompleted: 'btn-complete',
    currentStatus_qualityreviewpending: 'btn-pending',
    currentStatus_qualityreviewcompleted: 'btn-complete',
    currentStatus_supervisorreviewpending: 'btn-pending',
    currentStatus_supervisorreviewcompleted: 'btn-complete',
    currentStatus_reworkpending: 'btn-rework-pending',
    header_commonName: 'header-commonName',
    header_scientificName: 'header-scientificName',
    header_currentComment: 'header-currentComment',
    header_assignedTo: 'header-assignedTo',
    header_lastUpdatedBy: 'header-lastUpdatedBy',
  },
  rowSelectSettingList: [
    {
      id: 'status',
      label: 'Change Status',
      type: GRID_FILTER_TYPE.SELECT,
      iconMap: { unSelected: 'status.svg', selected: 'status-green.svg' },
    },
    {
      id: 'assignedTo',
      label: 'Assigned To',
      type: GRID_FILTER_TYPE.SELECT,
      iconMap: {
        unSelected: 'assigned-to.svg',
        selected: 'assigned-to-green.svg',
      },
    },
    {
      id: 'dueDate',
      label: 'Due Date',
      type: GRID_FILTER_TYPE.DATE,
      iconMap: { unSelected: 'calendar.svg', selected: 'calendar-green.svg' },
    },
    {
      id: 'comment',
      label: 'Comment',
      type: GRID_FILTER_TYPE.TEXT,
      iconMap: { unSelected: 'comment.svg', selected: 'comment-green.svg' },
    },
  ],
  filterList: [
    {
      id: 'commonName',
      label: 'Common Name',
      type: GRID_FILTER_TYPE.SEARCH,
    },
    {
      id: 'scientificName',
      label: 'Scientific Name',
      type: GRID_FILTER_TYPE.SEARCH,
    },
    {
      id: 'currentStatus',
      label: 'Status',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'assignedTo',
      label: 'Assigned To',
      type: GRID_FILTER_TYPE.SELECT,
      setDefaultOption: true,
    },
    {
      id: 'assignedPeriod',
      label: 'Assigned Period',
      type: GRID_FILTER_TYPE.DATE,
    },
    {
      id: 'lastUpdatedBy',
      label: 'Last Updated By',
      type: GRID_FILTER_TYPE.SELECT,
      role: [ROLES.admin, ROLES.supervisor],
    },
    {
      id: 'lastUpdatedPeriod',
      label: 'Last Updated Period',
      type: GRID_FILTER_TYPE.DATE,
      role: [ROLES.admin, ROLES.supervisor],
    },
    {
      id: 'dueDate',
      label: 'Due Date',
      type: GRID_FILTER_TYPE.DATE,
    },
    {
      id: 'sourceDatabase',
      label: 'Source',
      type: GRID_FILTER_TYPE.SELECT,
    },
  ],
  gridHeaderMap: {
    commonName: {
      label: 'Common Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
      sortable: false,
    },
    scientificName: {
      label: 'Scientific Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    currentStatus: {
      label: 'Current Status',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    assignedTo: {
      label: 'Assigned To',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
      sortKey: 'assignedTo',
    },
    lastUpdatedBy: {
      label: 'Last Updated By',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
      sortKey: 'lastUpdatedBy',
      role: [ROLES.admin, ROLES.supervisor],
    },
    dueDate: {
      label: 'Due Date',
      columnType: GRID_COLUMN_TYPE.DATE,
    },
    source: {
      label: 'Source',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    currentComment: {
      label: 'Current Comment',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'commonName',
    'scientificName',
    'currentStatus',
    'assignedTo',
    'lastUpdatedBy',
    'dueDate',
    'source',
    'currentComment',
  ],
};
export const PLANT_FUNCTIONALITY_GRID_SETTINGS: GridSettings = {
  dataGridID: 'plant-functionality-data-grid',
  dataGridClass: 'plant-functionality-data-grid',
  stylesMap: {
    currentStatus_Completed: 'btn-complete',
    currentStatus_Pending: 'btn-pending',
    currentStatus_Unassigned: 'btn-unassigned',
  },
  gridHeaderMap: {
    functionality: {
      label: 'Functionality',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    plantPart: {
      label: 'Plant Part',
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
    source: {
      label: 'Source',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    sourceLink: {
      label: 'Source Link',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    comment: {
      label: 'Comment',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'functionality',
    'plantPart',
    'explanation',
    'bioActiveCompounds',
    'source',
    'sourceLink',
    'comment',
  ],
};

export const PLANT_EXTRACTION_GRID_SETTINGS: GridSettings = {
  dataGridID: 'plant-extraction-data-grid',
  dataGridClass: 'plant-extraction-data-grid',
  stylesMap: {
    currentStatus_Completed: 'btn-complete',
    currentStatus_Pending: 'btn-pending',
    currentStatus_Unassigned: 'btn-unassigned',
  },
  gridHeaderMap: {
    plantPart: {
      label: 'Plant Part',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    plantSubPart: {
      label: 'Sub Part',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    plantForm: {
      label: 'Form',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    preparation: {
      label: 'Preparation',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    plantExtractionLabSampleStr: {
      label: 'Lab Samples',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'plantPart',
    'plantSubPart',
    'plantForm',
    'preparation',
    'plantExtractionLabSampleStr',
  ],
};

export const PLANT_TABS: TabPaneSettings = [
  {
    ID: 'physicoChemical',
    LABELS: ['Physico Chemical & ', 'Mechanical Properties'],
    COMPONENT: PlantPropertiesForm,
    PROPERTIES: PHYSICO_CHEMICAL_PROPERTIES,
  },
  {
    ID: 'organoleptic',
    LABELS: ['Organoleptic/', 'Sensory Properties'],
    COMPONENT: PlantPropertiesForm,
    PROPERTIES: ORGANOLETIC_SENSORY_PROPERTIES,
  },
  {
    ID: 'nutrional',
    LABELS: ['Nutritional', 'Information'],
    COMPONENT: PlantPropertiesForm,
    PROPERTIES: NUTRIONAL_PROPERTIES,
  },
  {
    ID: 'toxicology',
    LABELS: ['Toxicology'],
    COMPONENT: PlantPropertiesForm,
    PROPERTIES: TOXICITY_PROPERTIES,
  },
];

export const SAMPLES_GRID_SETTINGS: GridSettings = {
  dataGridID: 'samples-data-grid',
  dataGridClass: 'samples-data-grid',
  stylesMap: {
    currentStatus_Completed: 'btn-complete',
    currentStatus_Pending: 'btn-pending',
    currentStatus_Unassigned: 'btn-unassigned',
  },
  gridHeaderMap: {
    sampleNo: {
      label: 'Sample No',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    plantPart: {
      label: 'Plant Part',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    plantSubPart: {
      label: 'Sub Part',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    plantForm: {
      label: 'Form',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    preparation: {
      label: 'Sample',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    ph: {
      label: 'pH',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    ohc: {
      label: 'OHC',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    dsg: {
      label: 'DSG',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    fc: {
      label: 'FC',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    fs: {
      label: 'FS',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    bd: {
      label: 'BD',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    whc: {
      label: 'WHC',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    lgc: {
      label: 'LGC',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    moisture: {
      label: 'Moisture',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    es: {
      label: 'ES(%)',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    ec: {
      label: 'EC(%)',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'sampleNo',
    'plantPart',
    'plantSubPart',
    'plantForm',
    'preparation',
    'ph',
    'ohc',
    'dsg',
    'fc',
    'fs',
    'bd',
    'whc',
    'lgc',
    'moisture',
    'es',
    'ec',
  ],
};

// Additive Settings
export const ADDITIVE_GRID_SETTINGS: GridSettings = {
  dataGridID: 'additive-dashboard-data-grid',
  dataGridClass: 'additive-dashboard-data-grid-admin',
  limit: LIMIT,
  stylesMap: {
    currentStatus_completed: 'btn-complete',
    currentStatus_researchpending: 'research-pending',
    currentStatus_unassigned: 'btn-unassigned',
    currentStatus_researchcompleted: 'btn-complete',
    currentStatus_qualityreviewpending: 'btn-pending',
    currentStatus_qualityreviewcompleted: 'btn-complete',
    currentStatus_supervisorreviewpending: 'btn-pending',
    currentStatus_supervisorreviewcompleted: 'btn-complete',
    currentStatus_reworkpending: 'btn-rework-pending',
    header_additiveName: 'header-additiveName',
    header_foodCategory: 'header-foodCategory',
    header_assignedTo: 'header-assignedTo',
    header_lastUpdatedBy: 'header-lastUpdatedBy',
    header_currentComment: 'header-currentComment',
    header_plantReplacement: 'header-plantReplacement',
    plantReplacement: 'plantReplacement',
  },
  rowSelectSettingList: [
    {
      id: 'status',
      label: 'Change Status',
      type: GRID_FILTER_TYPE.SELECT,
      iconMap: { unSelected: 'status.svg', selected: 'status-green.svg' },
    },
    {
      id: 'assignedTo',
      label: 'Assigned To',
      type: GRID_FILTER_TYPE.SELECT,
      iconMap: {
        unSelected: 'assigned-to.svg',
        selected: 'assigned-to-green.svg',
      },
    },
    {
      id: 'dueDate',
      label: 'Due Date',
      type: GRID_FILTER_TYPE.DATE,
      iconMap: { unSelected: 'calendar.svg', selected: 'calendar-green.svg' },
    },
    {
      id: 'comment',
      label: 'Comment',
      type: GRID_FILTER_TYPE.TEXT,
      iconMap: { unSelected: 'comment.svg', selected: 'comment-green.svg' },
    },
  ],
  filterList: [
    {
      id: 'additiveName',
      label: 'Additive Name',
      type: GRID_FILTER_TYPE.SEARCH,
    },
    {
      id: 'enumber',
      label: 'Enumber',
      type: GRID_FILTER_TYPE.SEARCH,
    },
    // {
    //   id: 'productCategory',
    //   label: 'Product Category',
    //   type: GRID_FILTER_TYPE.SELECT,
    // },
    {
      id: 'function',
      label: 'Functionality',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'currentStatus',
      label: 'Current Status',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'assignedTo',
      label: 'Assigned To',
      type: GRID_FILTER_TYPE.SELECT,
      setDefaultOption: true,
    },
    {
      id: 'assignedPeriod',
      label: 'Assigned Period',
      type: GRID_FILTER_TYPE.DATE,
      role: [ROLES.admin, ROLES.supervisor],
    },
    {
      id: 'lastUpdatedBy',
      label: 'Last Updated By',
      type: GRID_FILTER_TYPE.SELECT,
      role: [ROLES.admin, ROLES.supervisor],
    },
    {
      id: 'lastUpdatedPeriod',
      label: 'Last Updated Period',
      type: GRID_FILTER_TYPE.DATE,
      role: [ROLES.admin, ROLES.supervisor],
    },
    {
      id: 'plantReplacement',
      label: 'Replacement Count',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'dueDate',
      label: 'Due Date',
      type: GRID_FILTER_TYPE.DATE,
    },
    {
      id: 'foodCategory',
      label: 'Food Category',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'foodCategoryAssignedTo',
      label: 'Food Category Assigned To',
      type: GRID_FILTER_TYPE.SELECT,
      role: [ROLES.admin, ROLES.supervisor],
    },
    {
      id: 'isAnimalBased',
      label: 'Is Animal Based',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'isUltraprocessed',
      label: 'Is Ultra Processed',
      type: GRID_FILTER_TYPE.SELECT,
    },
  ],
  gridHeaderMap: {
    additiveName: {
      label: 'Additive Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    enumber: {
      label: 'enumber',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    currentStatus: {
      label: 'Current Status',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    function: {
      label: 'Function',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    assignedTo: {
      label: 'Assigned To',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
      role: [ROLES.admin, ROLES.supervisor],
    },
    lastUpdatedBy: {
      label: 'Last Updated By',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
      role: [ROLES.admin, ROLES.supervisor],
    },
    dueDate: {
      label: 'Due Date',
      columnType: GRID_COLUMN_TYPE.DATE,
    },
    plantReplacement: {
      label: 'Plant Replacement',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    currentComment: {
      label: 'Current Comment',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    researcher: {
      label: 'Researcher',
      columnType: GRID_COLUMN_TYPE.TEXT,
      role: [ROLES.admin, ROLES.supervisor],
    },
  },
  headerKeyList: [
    'additiveName',
    'enumber',
    // 'productCategory',
    // 'foodCategory',
    'function',
    'currentStatus',
    'assignedTo',
    'lastUpdatedBy',
    'dueDate',
    'currentComment',
    'plantReplacement',
  ],
};

export const PLANT_DETAIL_TABS: TabPaneSettings = [
  {
    ID: 'plantDetail',
    LABELS: ['Plant Details'],
    COMPONENT: PlantDetail,
  },
  {
    ID: 'sustainability',
    LABELS: ['Sustainability'],
    COMPONENT: PlantPropertiesForm,
    PROPERTIES: SUSTAINABILITIES_PROPERTIES,
  },
  {
    ID: 'ayurveda',
    LABELS: ['Ayurveda'],
    COMPONENT: PlantPropertiesForm,
    PROPERTIES: AYURVEDAS_PROPERTIES,
  },
];

export const ADDITIVE_DETAIL_TABS: TabPaneSettings = [
  {
    ID: 'additiveDetail',
    LABELS: ['Additive Details'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: ADDITIVE_DETAILS,
  },
  {
    ID: 'ANIMAL_INGREDIENT',
    LABELS: ['Animal Ingredient'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: ANIMAL_INGREDIENT,
  },
  {
    ID: 'ANIMAL_USE_HEALTH',
    LABELS: ['Animal Use Health'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: ANIMAL_USE_HEALTH,
  },
  {
    ID: 'ULTRA_INGREDIENT',
    LABELS: ['Ultra Ingredient'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: ULTRA_INGREDIENT,
  },
  {
    ID: 'ULTRA_PROCESSED_HEALTH',
    LABELS: ['Ultra Processed Health'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: ULTRA_PROCESSED_HEALTH,
  },
  {
    ID: 'SUSTAINABILITY',
    LABELS: ['Subtainability'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: SUSTAINABILITY,
  },
  // {
  //   ID: 'physicoChemical',
  //   LABELS: ['Physico Chemical & Mechanical Properties'],
  //   COMPONENT: AdditivePropertiesForm,
  //   PROPERTIES: ADDITIVE_PHYSICO_CHEMICAL_PROPERTIES,
  // },
  // {
  //   ID: 'organoleptic',
  //   LABELS: ['Organoleptic/Sensory'],
  //   COMPONENT: AdditivePropertiesForm,
  //   PROPERTIES: ADDITIVE_ORGANOLETIC_SENSORY_PROPERTIES,
  // },
];

export const ADDITIVE_REPLACEMENT_GRID_SETTINGS: GridSettings = {
  dataGridID: 'additive-replacement-data-grid',
  dataGridClass: 'additive-replacement-data-grid',
  limit: 50,
  stylesMap: {
    replacementType_primary: 'btn-complete',
    replacementType_secondary: 'btn-pending',
  },
  filterList: [
    {
      id: 'productCategory',
      label: 'Product Category',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'foodCategory',
      label: 'Food Category',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'currentStatus',
      label: 'Status',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'replacementType',
      label: 'Replacement Type',
      type: GRID_FILTER_TYPE.SELECT,
    },
  ],
  gridHeaderMap: {
    replacementType: {
      label: 'Replacement Type',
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
    functionality: {
      label: 'Functionality',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    preparation: {
      label: 'Preparation',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    status: {
      label: 'Status',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    comment: {
      label: 'Comment',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'replacementType',
    'plantName',
    'plantPart',
    'plantForm',
    'preparation',
    'status',
    'comment',
  ],
};

export const USER_GRID_SETTINGS: GridSettings = {
  dataGridID: 'user-dashboard-data-grid',
  dataGridClass: 'user-dashboard-data-grid',
  limit: LIMIT,
  stylesMap: {
    currentStatus_active: 'btn-complete',
    currentStatus_inactive: 'btn-pending',
    currentStatus_deleted: 'btn-rework-pending',
    email: 'email',
    header_role: 'header_role',
  },
  rowSelectSettingList: [
    {
      id: 'currentStatus',
      label: 'Status',
      type: GRID_FILTER_TYPE.SELECT,
      iconMap: { unSelected: 'status.svg', selected: 'status-green.svg' },
    },
  ],
  filterList: [
    {
      id: 'name',
      label: 'Name',
      type: GRID_FILTER_TYPE.SEARCH,
    },
    {
      id: 'email',
      label: 'Email',
      type: GRID_FILTER_TYPE.SEARCH,
    },
    {
      id: 'currentStatus',
      label: 'Status',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'role',
      label: 'Role',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'createdBy',
      label: 'Created By',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'createdPeriod',
      label: 'Created Period',
      type: GRID_FILTER_TYPE.DATE,
    },
    {
      id: 'lastUpdatedBy',
      label: 'Last Updated By',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'lastUpdatedPeriod',
      label: 'Last Updated Period',
      type: GRID_FILTER_TYPE.DATE,
    },
  ],
  gridHeaderMap: {
    name: {
      label: 'Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
      sortable: false,
    },
    email: {
      label: 'Email',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    currentStatus: {
      label: 'Status',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    role: {
      label: 'Role',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    phoneNo: {
      label: 'Phone',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    createdBy: {
      label: 'Created By',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
    },
    lastUpdatedBy: {
      label: 'Last Updated By',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
    },
  },
  headerKeyList: [
    'name',
    'email',
    'currentStatus',
    'role',
    'phoneNo',
    'createdBy',
    'lastUpdatedBy',
  ],
};
export const ADDITIVE_SYNONYMS_GRID_SETTING: GridSettings = {
  dataGridID: 'additive-synonyms-data-grid',
  dataGridClass: 'additive-synonyms-data-grid',
  gridHeaderMap: {
    synonyms: {
      label: 'Synonyms',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    languageString: {
      label: 'Language',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: ['synonyms', 'languageString'],
};
export const PLANT_LOG_GRID_SETTINGS: GridSettings = {
  dataGridID: 'plant-log-dashboard-data-grid',
  dataGridClass: 'plant-log-dashboard-data-grid',
  limit: LIMIT,
  stylesMap: {
    currentStatus_Active: 'btn-complete',
    currentStatus_Inactive: 'btn-pending',
    currentStatus_Deleted: 'btn-rework-pending',
  },
  rowSelectSettingList: [
    {
      id: 'currentStatus',
      label: 'Status',
      type: GRID_FILTER_TYPE.SELECT,
      iconMap: { unSelected: 'status.svg', selected: 'status-green.svg' },
    },
  ],
  gridHeaderMap: {
    plantsActivityLog: {
      label: 'Log ID',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    plant: {
      label: 'Plant',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    taskAssigner: {
      label: 'Task Assigner',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
    },
    taskAssignedTo: {
      label: 'Task Assigned To',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
    },
    oldStatus: {
      label: 'Old Status',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    newStatus: {
      label: 'New Status',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    dueDate: {
      label: 'Due Date',
      columnType: GRID_COLUMN_TYPE.DATE,
    },
    createdBy: {
      label: 'Created By',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
      sortKey: 'user',
    },
    taskComment: {
      label: 'Task Comment',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'plantsActivityLog',
    'plant',
    'taskAssigner',
    'taskAssignedTo',
    'oldStatus',
    'newStatus',
    'dueDate',
    'createdBy',
    'taskComment',
  ],
};
export const ADDITIVE_LOG_GRID_SETTINGS: GridSettings = {
  dataGridID: 'plant-log-dashboard-data-grid',
  dataGridClass: 'plant-log-dashboard-data-grid',
  limit: LIMIT,
  stylesMap: {
    currentStatus_Active: 'btn-complete',
    currentStatus_Inactive: 'btn-pending',
    currentStatus_Deleted: 'btn-rework-pending',
  },
  rowSelectSettingList: [
    {
      id: 'currentStatus',
      label: 'Status',
      type: GRID_FILTER_TYPE.SELECT,
      iconMap: { unSelected: 'status.svg', selected: 'status-green.svg' },
    },
  ],
  gridHeaderMap: {
    additivesActivityLog: {
      label: 'Log ID',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    additive: {
      label: 'Additive',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    taskAssigner: {
      label: 'Task Assigner',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
    },
    taskAssignedTo: {
      label: 'Task Assigned To',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
    },
    oldStatus: {
      label: 'Old Status',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    newStatus: {
      label: 'New Status',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    dueDate: {
      label: 'Due Date',
      columnType: GRID_COLUMN_TYPE.DATE,
    },
    createdBy: {
      label: 'Created By',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
      sortKey: 'user',
    },
    taskComment: {
      label: 'Task Comment',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'additivesActivityLog',
    'additive',
    'taskAssigner',
    'taskAssignedTo',
    'oldStatus',
    'newStatus',
    'dueDate',
    'createdBy',
    'taskComment',
  ],
};
export const IMPORT_PLANT_DATA: GridSettings = {
  dataGridID: 'import-plant-grid',
  dataGridClass: 'import-plant-grid',
  stylesMap: {
    name: 'header-commonName',
    scientific_name: '',
    family: '',
    edible_use: '',
    edible_parts: '',
  },
  gridHeaderMap: {
    name: {
      label: 'Common Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    scientific_name: {
      label: 'Scientific Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    family: {
      label: 'Family',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    edible_use: {
      label: 'Edible Uses',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    edible_parts: {
      label: 'Edible Parts',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    remarks: {
      label: 'Remarks',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    comment: {
      label: 'Comment',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    source_database: {
      label: 'Source',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    remove: {
      label: 'Remove',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'name',
    'scientific_name',
    'family',
    'edible_use',
    'edible_parts',
    'remarks',
    'comment',
    'source_database',
    'remove',
  ],
};
export const IMPORT_ADDITIVE_DATA: GridSettings = {
  dataGridID: 'additive-plant-grid',
  dataGridClass: 'additive-plant-grid',
  stylesMap: {
    name: 'header-commonName',
    foodCategory: '',
    productCategory: '',
    functionality: '',
    remarks: '',
  },
  gridHeaderMap: {
    name: {
      label: 'Additive Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    foodCategory: {
      label: 'Food Category',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
    },
    productCategory: {
      label: 'Product Category',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
    },
    functionality: {
      label: 'Function',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
    },
    eNumber: {
      label: 'E Number',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    maxLevel: {
      label: 'Max Level',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    remarks: {
      label: 'Remarks',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    comments: {
      label: 'Comment',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    remove: {
      label: 'Remove',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'name',
    'foodCategory',
    'productCategory',
    'functionality',
    'eNumber',
    'maxLevel',
    'remarks',
    'comments',
    'remove',
  ],
};

export const BULK_EXT_ALLOWED = [
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-excel',
  'text/csv',
];

export const ADDITIVE_ASSIGNMENTS: GridSettings = {
  dataGridID: 'additive-assignment-data-grid',
  dataGridClass: 'additive-assignment-data-grid',
  stylesMap: {
    workStatus_completed: 'btn-complete',
    workStatus_researchpending: 'research-pending',
    workStatus_unassigned: 'btn-unassigned',
    workStatus_researchcompleted: 'btn-complete',
    workStatus_qualityreviewpending: 'btn-pending',
    workStatus_qualityreviewcompleted: 'btn-complete',
    workStatus_supervisorreviewpending: 'btn-pending',
    workStatus_supervisorreviewcompleted: 'btn-complete',
    userStatus_active: 'btn-unassigned',
    userStatus_inactive: 'btn-complete',
  },
  filterList: [
    {
      id: 'foodCategory',
      label: 'Food Category',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'workStatus',
      label: 'Current Status',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'userStatus',
      label: 'User Status',
      type: GRID_FILTER_TYPE.SELECT,
    },
  ],
  gridHeaderMap: {
    foodCategory: {
      label: 'Food Category',
      columnType: GRID_COLUMN_TYPE.TEXT,
      sortable: false,
    },
    currentComment: {
      label: 'Current Comment',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
      sortable: false,
    },
    assignedTo: {
      label: 'Assigned To',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
      sortable: false,
    },
    userStatus: {
      label: 'Status',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
      sortable: false,
    },
    workStatus: {
      label: 'Current Status',
      columnType: GRID_COLUMN_TYPE.TEXT,
      sortable: false,
    },
    lastUpdatedBy: {
      label: 'Assigned By',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
      sortable: false,
    },
  },
  headerKeyList: [
    'foodCategory',
    'assignedTo',
    'userStatus',
    'workStatus',
    'currentComment',
    'lastUpdatedBy',
  ],
};

export const ADDITIVE_REPLACEMENT_SUGGESTIONS_GRID_SETTINGS: GridSettings = {
  dataGridID: 'additive-replacement-suggestion-grid',
  dataGridClass: 'additive-replacement-suggestion-grid',
  stylesMap: {
    currentStatus_Completed: 'btn-complete',
    currentStatus_Pending: 'btn-pending',
    currentStatus_Unassigned: 'btn-unassigned',
  },
  gridHeaderMap: {
    plantId: {
      label: 'Plant ID',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    plantName: {
      label: 'Plant Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    functionalityName: {
      label: 'Functionality',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    plantPartName: {
      label: 'Plant Part',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: ['plantId', 'plantName', 'functionalityName', 'plantPartName'],
};
export const ADDITIVE_SUGGESION_FILTERS = [
  {
    id: 'boilingPoint',
    label: 'Boiling Point (degree C)',
  },
  {
    id: 'phMaximumConcentration',
    label: 'Ph Maximum Concentration',
  },
  {
    id: 'meltingFreezingPoint',
    label: 'Melting Freezing Point (degree C)',
  },
];
export const ADDITIVE_REPLACEMENT_GROUPS_SETTING: GridSettings = {
  dataGridID: 'additive-replacement-groups-grid',
  dataGridClass: 'additive-replacement-groups-grid',
  gridHeaderMap: {
    group: {
      label: 'Group Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    replacement: {
      label: 'Replacements',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    replacementGroupFoodCategoryStr: {
      label: 'Food Category',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    replacementGroupProductCategoryStr: {
      label: 'Product Category',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'group',
    'replacement',
    'replacementGroupFoodCategoryStr',
    'replacementGroupProductCategoryStr',
  ],
};
export const PLANT_LEFT_MENU: LeftPaneSettings = [
  {
    ID: 'plant-details',
    LABEL: 'Plant Details',
  },
  {
    ID: 'plant-funcationalities',
    LABEL: 'Functionalities',
  },
  {
    ID: 'plant-preparations',
    LABEL: 'Preparations',
  },
  {
    ID: 'lab-validation',
    LABEL: 'Lab Validations',
  },
  {
    ID: 'internet',
    LABEL: 'Secondary Research',
  },
  {
    ID: 'activity-log',
    LABEL: 'Activity Logs',
  },
];
export const ADDITIVE_LEFT_MENU: LeftPaneSettings = [
  {
    ID: 'additive-details',
    LABEL: 'Additive Details',
  },
  {
    ID: 'additive-synonyms',
    LABEL: 'Synonyms',
  },
  {
    ID: 'replacements-suggestions',
    LABEL: 'Replacements Suggestions',
  },
  {
    ID: 'prior-replacements',
    LABEL: 'Prior Replacements',
  },
  {
    ID: 'replacement-groups',
    LABEL: 'Replacement Groups',
  },
  {
    ID: 'internet',
    LABEL: 'Secondary Research',
  },
  {
    ID: 'additive-assignments',
    LABEL: 'Additive Assignments',
  },
  {
    ID: 'activity-log',
    LABEL: 'Activity Logs',
  },
];

export const INTERNET_MENU: LeftPaneSettings = [
  {
    ID: 'https://www.researchgate.net/',
    LABEL: 'Research Gate',
  },
  {
    ID: 'https://scholar.google.com/',
    LABEL: 'Scholar',
  },
  {
    ID: 'http://gbpihedenvis.nic.in/PDFs/Glossary_Medicinal_Plants_Springer.pdf',
    LABEL: 'Springer',
  },
  {
    ID: 'https://plants.usda.gov/',
    LABEL: 'USDA',
  },
  {
    ID: 'https://pfaf.org/user/Default.aspx',
    LABEL: 'PFAF',
  },
];
export const PRIOR_REPLACEMENT_STATUS_LIST: LookUp[] = [
  {
    value: TASK_STATUS.Completed,
    label: 'Completed',
  },
  {
    value: TASK_STATUS.Rework_Pending,
    label: 'Rework',
  },
];
export const PRIOR_REPLACEMENT_TYPE_LIST: LookUp[] = [
  {
    value: 1,
    label: 'Primary',
  },
  {
    value: 2,
    label: 'Secondary',
  },
];
