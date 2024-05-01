import { GRID_COLUMN_TYPE, GridSettings } from './types';
export const LOG_REPORT = 'logReport';
export const ENERGY_DRINK_REPORT = 'energyDrink';
export const ADMIN_REPORT = 'admin_report';
export const FORMULATION_REPORT = 'formulationReport';
export const QUALITY_REVIEW_TO_REWORK_PENDING =
  'quality-review-to-rework-pending';
export const REWORK_PENDING_TO_QUALITY_REVIEW =
  'rework-pending-to-quality-review';
export const RESEARCH_PENDING_TO_QUALITY_REVIEW_PENDING =
  'research-pending-to-quality-review-pending';
export const ADDITIVE_ASSIGNMENT_STATUS_CHANGE =
  'additive-assignment-status-change';
export const ADDITIVE_STATUS_CHANGE =
  'additive-status-change';  
export const RESEARCH_PENDING_TO_QUALITY_REVIEW_PENDING_GRID_SETTINGS: GridSettings =
  {
    dataGridID: 'research-pending-to-quality-review-pending-data-grid',
    dataGridClass: 'weekly-energy-drink-report-data-grid',
    gridHeaderMap: {
      reportingDate: {
        label: 'Reporting Date',
        columnType: GRID_COLUMN_TYPE.TEXT,
      },
      user: {
        label: 'User',
        columnType: GRID_COLUMN_TYPE.TEXT,
      },
      additive: {
        label: 'Additive',
        columnType: GRID_COLUMN_TYPE.TEXT,
      },
      foodCategory: {
        label: 'Food Category',
        columnType: GRID_COLUMN_TYPE.TEXT,
      },
      functionality: {
        label: 'Functionality',
        columnType: GRID_COLUMN_TYPE.TEXT,
      },
      primaryReplacementCount: {
        label: 'Primary Replacement Count',
        columnType: GRID_COLUMN_TYPE.TEXT,
      },
      secondaryReplacementCount: {
        label: 'Secondary Replacement Count',
        columnType: GRID_COLUMN_TYPE.TEXT,
      },
    },
    headerKeyList: [
      'reportingDate',
      'user',
      'additive',
      'foodCategory',
      'functionality',
      'primaryReplacementCount',
      'secondaryReplacementCount',
    ],
  };

export const QUALITY_REVIEW_TO_REWORK_PENDING_GRID_SETTINGS: GridSettings = {
  dataGridID: 'quality-review-to-rework-pending-data-grid',
  dataGridClass: 'weekly-energy-drink-report-data-grid',
  gridHeaderMap: {
    reportingDate: {
      label: 'Reporting Date',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    reviewer: {
      label: 'Reviewer',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    additive: {
      label: 'Additive',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    foodCategory: {
      label: 'Food Category',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    functionality: {
      label: 'Functionality',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    reviewStatus: {
      label: 'Review Status',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'reportingDate',
    'reviewer',
    'additive',
    'foodCategory',
    'functionality',
    'reviewStatus',
  ],
};

export const REWORK_PENDING_TO_QUALITY_REVIEW_GRID_SETTINGS: GridSettings = {
  dataGridID: 'rework-pending-to-quality-review-data-grid',
  dataGridClass: 'weekly-energy-drink-report-data-grid',
  stylesMap: {
    toStatus_completed: 'btn-complete',
    toStatus_researchpending: 'research-pending',
    toStatus_unassigned: 'btn-unassigned',
    toStatus_researchcompleted: 'btn-complete',
    toStatus_qualityreviewpending: 'btn-pending',
    toStatus_qualityreviewcompleted: 'btn-complete',
    toStatus_supervisorreviewpending: 'btn-pending',
    toStatus_supervisorreviewcompleted: 'btn-complete',
    toStatus_reworkpending: 'btn-rework-pending',
    toStatus_reworkcompleted: 'btn-complete',
    fromStatus_completed: 'btn-complete',
    fromStatus_researchpending: 'research-pending',
    fromStatus_unassigned: 'btn-unassigned',
    fromStatus_researchcompleted: 'btn-complete',
    fromStatus_qualityreviewpending: 'btn-pending',
    fromStatus_qualityreviewcompleted: 'btn-complete',
    fromStatus_supervisorreviewpending: 'btn-pending',
    fromStatus_supervisorreviewcompleted: 'btn-complete',
    fromStatus_reworkpending: 'btn-rework-pending',
    fromStatus_reworkcompleted: 'btn-complete',
  },
  gridHeaderMap: {
    reportingDate: {
      label: 'Reporting Date',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    additive: {
      label: 'Additive',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    foodCategory: {
      label: 'Food Category',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    functionality: {
      label: 'Functionality',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    assignedTo: {
      label: 'Assigned To',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
    },
    fromStatus: {
      label: 'From Status',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    toStatus: {
      label: 'To Status',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    assignedBy: {
      label: 'Assigned By',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
    },
  },
  headerKeyList: [
    'reportingDate',
    'additive',
    'foodCategory',
    'functionality',
    'assignedTo',
    'fromStatus',
    'toStatus',
    'assignedBy',
  ],
};
export const ADDITIVE_ASSIGNMENT_GRID_SETTINGS: GridSettings = {
  dataGridID: 'rework-pending-to-quality-review-data-grid',
  dataGridClass: 'weekly-energy-drink-report-data-grid',
  stylesMap: {
    toStatus_completed: 'btn-complete',
    toStatus_researchpending: 'research-pending',
    toStatus_unassigned: 'btn-unassigned',
    toStatus_researchcompleted: 'btn-complete',
    toStatus_qualityreviewpending: 'btn-pending',
    toStatus_qualityreviewcompleted: 'btn-complete',
    toStatus_supervisorreviewpending: 'btn-pending',
    toStatus_supervisorreviewcompleted: 'btn-complete',
    toStatus_reworkpending: 'btn-rework-pending',
    toStatus_reworkcompleted: 'btn-complete',
    fromStatus_completed: 'btn-complete',
    fromStatus_researchpending: 'research-pending',
    fromStatus_unassigned: 'btn-unassigned',
    fromStatus_researchcompleted: 'btn-complete',
    fromStatus_qualityreviewpending: 'btn-pending',
    fromStatus_qualityreviewcompleted: 'btn-complete',
    fromStatus_supervisorreviewpending: 'btn-pending',
    fromStatus_supervisorreviewcompleted: 'btn-complete',
    fromStatus_reworkpending: 'btn-rework-pending',
    fromStatus_reworkcompleted: 'btn-complete',
  },
  gridHeaderMap: {
    reportingDate: {
      label: 'Reporting Date',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    additive: {
      label: 'Additive',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    functionality: {
      label: 'Functionality',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    assignedTo: {
      label: 'Assigned To',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
    },
    fromStatus: {
      label: 'From Status',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    toStatus: {
      label: 'To Status',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    assignedBy: {
      label: 'Assigned By',
      columnType: GRID_COLUMN_TYPE.CUSTOM,
    },
  },
  headerKeyList: [
    'reportingDate',
    'additive',
    'functionality',
    'assignedTo',
    'fromStatus',
    'toStatus',
    'assignedBy',
  ],
};
export const DAILY_REPORT_GRID_SETTINGS: GridSettings = {
  dataGridID: 'daily-report-data-grid',
  dataGridClass: 'daily-report-data-grid',
  gridHeaderMap: {
    reportingDate: {
      label: 'Reporting Date',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    userName: {
      label: 'User Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    category: {
      label: 'Category',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    reviewed: {
      label: 'Reviewed',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    reviewApproved: {
      label: 'Reviewed Approved',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'reportingDate',
    'userName',
    'category',
    'reviewed',
    'reviewApproved',
  ],
};
export const WEEKLY_ENERGY_DRINK_GRID_SETTINGS: GridSettings = {
  dataGridID: 'weekly-energy-drink-report-data-grid',
  dataGridClass: 'weekly-energy-drink-report-data-grid',
  gridHeaderMap: {
    replacementId: {
      label: 'Replacement Id',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    replacementType: {
      label: 'Replacement Type',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    additiveName: {
      label: 'Additive Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    functionality: {
      label: 'Functionality',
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
    preparation: {
      label: 'Preparation',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'replacementId',
    'additiveName',
    'plantName',
    'plantPart',
    'plantForm',
    'functionality',
    'preparation',
  ],
};

export const ADMIN_REPORT_GRID_SETTINGS: GridSettings = {
  dataGridID: 'admin-report-data-grid',
  dataGridClass: 'admin-report-data-grid',
  gridHeaderMap: {
    total_no_of_plants: {
      label: 'Total no. of plants',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    total_no_of_data_points_in_all_plants: {
      label: 'Total no. of data points across all plants',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    total_no_of_plants_with_10_basic_data_points: {
      label: 'No. of plants with 10 Basic data points',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    total_no_of_functionality: {
      label: 'Total no. of unique functionality across all plants',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    total_no_of_preparation: {
      label: 'Total no. of preparation across all plants',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    total_no_of_lab_validated_samples: {
      label: 'Total. no. of lab validated ingredients linked to formulations',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    total_no_of_data_points_lab_validated_sample: {
      label: 'Total no. of data points under lab-validated samples',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    total_no_of_additives: {
      label: 'Total no. of additives',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    total_no_of_data_points_in_all_additives: {
      label: 'Total no. of data points across all additive',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    total_no_of_replacement: {
      label: 'Total no. of replacement mapped across all additives',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    created_at: {
      label: 'created_at',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'total_no_of_plants',
    'total_no_of_data_points_in_all_plants',
    'total_no_of_plants_with_10_basic_data_points',
    'total_no_of_functionality',
    'total_no_of_preparation',
    'total_no_of_lab_validated_samples',
    'total_no_of_data_points_lab_validated_sample',
    'total_no_of_additives',
    'total_no_of_data_points_in_all_additives',
    'total_no_of_replacement',
    'created_at',
  ],
};

export const DAILY_FORMULATION_GRID_SETTINGS: GridSettings = {
  dataGridID: 'daily-formulation-report-data-grid',
  dataGridClass: 'daily-formulation-report-data-grid',
  gridHeaderMap: {
    productName: {
      label: 'Product Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    formulationName: {
      label: 'Formulation Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    userName: {
      label: 'User Name',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    email: {
      label: 'Email',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    phone: {
      label: 'Phone',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
    replacementGroup: {
      label: 'Replacement Group',
      columnType: GRID_COLUMN_TYPE.TEXT,
    },
  },
  headerKeyList: [
    'productName',
    'formulationName',
    'userName',
    'email',
    'phone',
    'replacementGroup',
  ],
};

//test file comment
