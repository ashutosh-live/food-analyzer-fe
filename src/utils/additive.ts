import AdditivePropertiesForm from '../components/Additive/AdditivePropertiesForm';
import LinkPreparation from '../components/Additive/LinkPreparation';
import {
  ADDITIVE_DETAILS,
  ANIMAL_DETAILS,
  ADDITIVE_ULTRA_DETAILS,
  ADDITIVE_ORGANOLETIC_SENSORY_PROPERTIES,
  ADDITIVE_PHYSICO_CHEMICAL_PROPERTIES,
  ANIMAL_INGREDIENT,
  ANIMAL_USE_HEALTH,
  SUSTAINABILITY,
  ULTRA_INGREDIENT,
  ULTRA_PROCESSED_HEALTH,
} from './additiveProperties';
import { LIMIT, ROLES } from './constants';
import {
  AdditiveTabPaneSettings,
  GRID_COLUMN_TYPE,
  GRID_FILTER_TYPE,
  GridSettings,
  LeftPaneSettings,
} from './types';

export const ADDITIVE_ULTRA_TABS: AdditiveTabPaneSettings = [
  {
    ID: 'additiveDetail',
    LABELS: ['Ingredient Details'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: ADDITIVE_ULTRA_DETAILS,
  },
  {
    ID: 'ultraIngredient',
    LABELS: ['Ultra Processed'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: ULTRA_INGREDIENT,
  },
  {
    ID: 'ultraProcessedHealth',
    LABELS: ['Ultra Processed Health'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: ULTRA_PROCESSED_HEALTH,
  },
  {
    ID: 'sustainability',
    LABELS: ['Subtainability'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: SUSTAINABILITY,
  },
  {
    ID: 'linkPreparation',
    LABELS: ['Link Preparation'],
    COMPONENT: LinkPreparation,
  },
];
export const ADDITIVE_ANIMAL_TABS: AdditiveTabPaneSettings = [
  {
    ID: 'additiveDetail',
    LABELS: ['Ingredient Details'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: ANIMAL_DETAILS,
  },
  {
    ID: 'animalIngredient',
    LABELS: ['Animal Ingredient'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: ANIMAL_INGREDIENT,
  },
  {
    ID: 'animalUseHealth',
    LABELS: ['Animal Use Health'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: ANIMAL_USE_HEALTH,
  },
  {
    ID: 'sustainability',
    LABELS: ['Subtainability'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: SUSTAINABILITY,
  },
];
export const ADDITIVE_DETAIL_TABS: AdditiveTabPaneSettings = [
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
  {
    ID: 'sustainability',
    LABELS: ['Subtainability'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: SUSTAINABILITY,
  },
];
export const ADDITIVE_ALL_TABS: AdditiveTabPaneSettings = [
  {
    ID: 'additiveDetail',
    LABELS: ['Ingredient Details'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: ADDITIVE_DETAILS,
  },
  {
    ID: 'animalIngredient',
    LABELS: ['Animal Ingredient'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: ANIMAL_INGREDIENT,
  },
  {
    ID: 'animalUseHealth',
    LABELS: ['Animal Use Health'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: ANIMAL_USE_HEALTH,
  },
  {
    ID: 'ultraIngredient',
    LABELS: ['Ultra Processed'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: ULTRA_INGREDIENT,
  },
  {
    ID: 'ultraProcessedHealth',
    LABELS: ['Ultra Processed Health'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: ULTRA_PROCESSED_HEALTH,
  },
  {
    ID: 'sustainability',
    LABELS: ['Subtainability'],
    COMPONENT: AdditivePropertiesForm,
    PROPERTIES: SUSTAINABILITY,
  },
  {
    ID: 'linkPreparation',
    LABELS: ['Link Preparation'],
    COMPONENT: LinkPreparation,
  },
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
    createdBy: {
      label: 'Created By',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },    
    updatedBy: {
      label: 'Updated By',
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
    'createdBy',
    'updatedBy',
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
    plantSubPart: {
      label: 'Plant Sub Part',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    plantPartForm: {
      label: 'Form',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    preparation: {
      label: 'Preparation',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'plantId',
    'plantName',
    'plantPartName',
    'plantSubPart',
    'plantPartForm',
    'preparation',
  ],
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
export const INGREDIENT_LEFT_MENU: LeftPaneSettings = [
  {
    ID: 'additive-details',
    LABEL: 'Ingredient Details',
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
    LABEL: 'Ingredient Assignments',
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
      id: 'categoryStatus',
      label: 'Food Category Status',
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
// export const OTHER_PRIOR_ADDITIVES: GridSettings = {
//   dataGridID: 'other-prior-additive-data-grid',
//   dataGridClass: 'other-prior-additive-data-grid',
//   gridHeaderMap: {
//     additiveName: {
//       label: 'Additive Name',
//       columnType: GRID_COLUMN_TYPE.TEXT,
//     },
//     plantName: {
//       label: 'Plant Name',
//       columnType: GRID_COLUMN_TYPE.TEXT,
//     },
//     plantPartName: {
//       label: 'Plant Part',
//       columnType: GRID_COLUMN_TYPE.TEXT,
//     },
//     formName: {
//       label: 'Plant Part',
//       columnType: GRID_COLUMN_TYPE.TEXT,
//     },
//     comment: {
//       label: 'Comment',
//       columnType: GRID_COLUMN_TYPE.TEXT,
//     },
//     status: {
//       label: 'Status',
//       columnType: GRID_COLUMN_TYPE.TEXT,
//     },
//   },
//   headerKeyList: [
//     'additiveName',
//     'plantName',
//     'plantPartName',
//     'formName',
//     'comment',
//     'status',
//   ],
// };
// Additive Assignment DashboardSettings
export const ADDITIVE_ASSIGNMENT_GRID_SETTINGS: GridSettings = {
  dataGridID: 'additive-assignment-dashboard-data-grid',
  dataGridClass: 'additive-dashboard-data-grid-admin',
  limit: LIMIT,
  stylesMap: {
    workStatus_completed: 'btn-complete',
    workStatus_researchpending: 'research-pending',
    workStatus_unassigned: 'btn-unassigned',
    workStatus_researchcompleted: 'btn-complete',
    workStatus_qualityreviewpending: 'btn-pending',
    workStatus_qualityreviewcompleted: 'btn-complete',
    workStatus_supervisorreviewpending: 'btn-pending',
    workStatus_supervisorreviewcompleted: 'btn-complete',
    workStatus_reworkpending: 'btn-rework-pending',
    header_additiveName: 'header-additiveName-assignment',
    header_enumber: 'header-enumber-assignment',
    header_foodCategory: 'header-foodCategory',
    header_assignedTo: 'header-assignedTo',
    header_assignedBy: 'header-assignedBy',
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
      id: 'assignedBy',
      label: 'Assigned By',
      type: GRID_FILTER_TYPE.SELECT,
      iconMap: {
        unSelected: 'assigned-by.svg',
        selected: 'assigned-by-green.svg',
      },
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
    {
      id: 'workStatus',
      label: 'Status',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'function',
      label: 'Functionality',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'foodCategory',
      label: 'Food Category',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'assignedTo',
      label: 'Assigned To',
      type: GRID_FILTER_TYPE.SELECT,
    },
    {
      id: 'assignedBy',
      label: 'Assigned By',
      type: GRID_FILTER_TYPE.SELECT,
    },
  ],
  gridHeaderMap: {
    additiveName: {
      label: 'Additive Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    enumber: {
      label: 'Enumber',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    foodCategory: {
      label: 'Food Category',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    function: {
      label: 'Functionality',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    workStatus: {
      label: 'Status',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    currentComment: {
      label: 'Current Comment',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    plantReplacement: {
      label: '# Of Replacement',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    assignedTo: {
      label: 'Assigned To',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
    },
    lastUpdatedBy: {
      label: 'Assigned By',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
      role: [ROLES.admin, ROLES.supervisor],
    },
  },
  headerKeyList: [
    'additiveName',
    'enumber',
    'foodCategory',
    'function',
    'assignedTo',
    'workStatus',
    'lastUpdatedBy',
    'currentComment',
    'plantReplacement',
  ],
};
