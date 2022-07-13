import {
  GRID_FILTER_TYPE,
  GRID_COLUMN_TYPE,
  GridSettings,
  TabPaneSettings,
  LookUp,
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
} from './additiveProperties';
import PlantPropertiesForm from '../components/Plant/PlantPropertiesForm';
import AdditivePropertiesForm from '../components/Additive/AdditivePropertiesForm';

// APP TEXT
// PAGES TITLE

// UI CONSTANTS
export const DEFAULT_DATE_FORMAT = 'dd-MM-yyyy';
export const LIMIT = 50;
export const TASK_EDIT_PERMISSION = [7, 4];
export const PLANT_LOG_PERMISSION = [7, 4];
export const ADDITIVE_LOG_PERMISSION = [7, 4];
export const ADMIN_ROUTE_PERMISSION = [7];
export const PLANT_REQUIRED_IMAGES = 11;
export const PATH_TITLE_MAP: Record<string, string> = {
  '/plants': 'Plants Dashboard',
  '/additives': 'Additives Dashboard',
  '/users': 'Users Dashoard',
};

export const TASK_STATUS_LIST = [
  {
    ID: 1,
    STATUS: 'Unassigned',
    TYPE: '',
    ICON: 'unassigned.svg',
  },
  {
    ID: 2,
    STATUS: 'Research Pending',
    TYPE: 'researchPending',
    ICON: 'research-pending.svg',
  },
  {
    ID: 3,
    STATUS: 'Research Completed',
    TYPE: 'researchComplete',
    ICON: 'research-completed.svg',
  },
  {
    ID: 9,
    STATUS: 'Rework Pending',
    TYPE: 'reworkPending',
    ICON: 'rework-pending.svg',
  },
];
export const USER_ROLE_LIST = [
  {
    ID: 4,
    ROLE: 'Supervisor',
    TYPE: 'unassigned',
    ICON: 'unassigned.svg',
  },
  {
    ID: 6,
    ROLE: 'Food Scientist',
    TYPE: 'researchPending',
    ICON: 'research-pending.svg',
  },
  {
    ID: 15,
    ROLE: 'QA',
    TYPE: 'researchComplete',
    ICON: 'research-completed.svg',
  },
  {
    ID: 5,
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
  dataGridClass: 'plant-dashboard-data-grid',
  limit: LIMIT,
  stylesMap: {
    currentStatus_Completed: 'btn-complete',
    currentStatus_ResearchPending: 'btn-pending',
    currentStatus_Unassigned: 'btn-unassigned',
    currentStatus_ResearchCompleted: 'btn-complete',
    currentStatus_QualityReviewPending: 'btn-pending',
    currentStatus_QualityReviewCompleted: 'btn-complete',
    currentStatus_SupervisorReviewPending: 'btn-pending',
    currentStatus_SupervisorReviewCompleted: 'btn-complete',
    currentStatus_ReworkPending: 'btn-rework-pending',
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
      role: [7, 4],
    },
    {
      id: 'lastUpdatedPeriod',
      label: 'Last Updated Period',
      type: GRID_FILTER_TYPE.DATE,
      role: [7, 4],
    },
    {
      id: 'dueDate',
      label: 'Due Date',
      type: GRID_FILTER_TYPE.DATE,
    },
    // {
    //   id: 'sourceDatabase',
    //   label: 'Source',
    //   type: GRID_FILTER_TYPE.SELECT,
    // },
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
      role: [7, 4],
    },
    dueDate: {
      label: 'Due Date',
      columnType: GRID_COLUMN_TYPE.DATE,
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
    plantForm: {
      label: 'Form',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    preparation: {
      label: 'Preparation',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: ['plantPart', 'plantForm', 'preparation'],
};

export const PLANT_DETAIL_TABS: TabPaneSettings = [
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
    LABELS: ['Nutrional', 'Information'],
    COMPONENT: PlantPropertiesForm,
    PROPERTIES: NUTRIONAL_PROPERTIES,
  },
  {
    ID: 'toxicology',
    LABELS: ['Toxicology'],
    COMPONENT: PlantPropertiesForm,
    PROPERTIES: TOXICITY_PROPERTIES,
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

// Additive Settings
export const ADDITIVE_GRID_SETTINGS: GridSettings = {
  dataGridID: 'additive-dashboard-data-grid',
  dataGridClass: 'additive-dashboard-data-grid',
  limit: LIMIT,
  stylesMap: {
    currentStatus_Completed: 'btn-complete',
    currentStatus_ResearchPending: 'btn-pending',
    currentStatus_Unassigned: 'btn-unassigned',
    currentStatus_ResearchCompleted: 'btn-complete',
    currentStatus_QualityReviewPending: 'btn-pending',
    currentStatus_QualityReviewCompleted: 'btn-complete',
    currentStatus_SupervisorReviewPending: 'btn-pending',
    currentStatus_SupervisorReviewCompleted: 'btn-complete',
    currentStatus_ReworkPending: 'btn-rework-pending',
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
      role: [7, 4],
    },
    {
      id: 'assignedPeriod',
      label: 'Assigned Period',
      type: GRID_FILTER_TYPE.DATE,
      role: [7, 4],
    },
    {
      id: 'lastUpdatedBy',
      label: 'Last Updated By',
      type: GRID_FILTER_TYPE.SELECT,
      role: [7, 4],
    },
    {
      id: 'lastUpdatedPeriod',
      label: 'Last Updated Period',
      type: GRID_FILTER_TYPE.DATE,
      role: [7, 4],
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
  ],
  gridHeaderMap: {
    additiveName: {
      label: 'Additive Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    productCategory: {
      label: 'Product Category',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    foodCategory: {
      label: 'Food Category',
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
      role: [7, 4],
    },
    lastUpdatedBy: {
      label: 'Last Updated By',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
      role: [7, 4],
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
      role: [7, 4],
    },
  },
  headerKeyList: [
    'additiveName',
    'productCategory',
    'foodCategory',
    'function',
    'currentStatus',
    'assignedTo',
    'lastUpdatedBy',
    'dueDate',
    'currentComment',
    'plantReplacement',
  ],
};

export const ADDITIVE_DETAIL_TABS: TabPaneSettings = [
  {
    ID: 'additiveDetail',
    LABELS: ['Additive Details'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: ADDITIVE_DETAILS,
  },
  {
    ID: 'physicoChemical',
    LABELS: ['Physico Chemical & Mechanical Properties'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: ADDITIVE_PHYSICO_CHEMICAL_PROPERTIES,
  },
  {
    ID: 'organoleptic',
    LABELS: ['Organoleptic/Sensory'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: ADDITIVE_ORGANOLETIC_SENSORY_PROPERTIES,
  },
];

export const ADDITIVE_REPLACEMENT_GRID_SETTINGS: GridSettings = {
  dataGridID: 'additive-replacement-data-grid',
  dataGridClass: 'additive-replacement-data-grid',
  stylesMap: {
    currentStatus_Completed: 'btn-complete',
    currentStatus_Pending: 'btn-pending',
    currentStatus_Unassigned: 'btn-unassigned',
  },
  gridHeaderMap: {
    replacementId: {
      label: 'Replacement ID',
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
  },
  headerKeyList: [
    'replacementId',
    'plantName',
    'functionality',
    'plantPart',
    'plantForm',
    'preparation',
  ],
};

export const USER_GRID_SETTINGS: GridSettings = {
  dataGridID: 'user-dashboard-data-grid',
  dataGridClass: 'user-dashboard-data-grid',
  limit: LIMIT,
  stylesMap: {
    currentStatus_Active: 'btn-complete',
    currentStatus_Inactive: 'btn-pending',
    currentStatus_Deleted: 'btn-rework-pending',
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
export const IMPORT_GRID_SETTINGS: GridSettings = {
  dataGridID: 'import-data-grid',
  dataGridClass: 'import-data-grid',
  limit: LIMIT,
  stylesMap: {
    header_commonName: 'header-commonName',
    header_scientificName: 'header-scientificName',
    header_currentComment: 'header-currentComment',
    header_assignedTo: 'header-assignedTo',
    header_lastUpdatedBy: 'header-lastUpdatedBy',
  },
  gridHeaderMap: {
    commonName: {
      label: 'Common Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    scientificName: {
      label: 'Scientific Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    family: {
      label: 'Family',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    edibleUses: {
      label: 'Edible Uses',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    edibleParts: {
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
  },
  headerKeyList: [
    'commonName',
    'scientificName',
    'family',
    'edibleUses',
    'edibleParts',
    'remarks',
    'comment',
  ],
};
export const IMPORT_PLANT_HEADER = [
  'Common Name',
  'Scientific Name',
  'Family',
  'Edible Uses',
  'Edible Parts',
  'Remarks',
  'Comment',
];
