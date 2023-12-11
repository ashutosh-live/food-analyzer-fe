import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as AdditiveService from '../services/ultraProcessed';

import {
  GridData,
  GridFilterOptionsMap,
  SERVICE_STATUS,
  TaskScoreDetail,
  LookUp,
  TaskFormData,
  GridRow,
  CreateAdditiveTask,
  AdditiveTaskFormData,
  AssignAdditiveTask,
} from '../utils/types';
import { toastNotifyError, toastNotifySucess } from './toast';
import { getTime } from 'date-fns';
import { setLeftMenu } from './additiveDetail';

// Define a type for the slice state
interface UltraProcessedDashboardDetail {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  taskScoreList: TaskScoreDetail[];
  ultraProcessedFilterOptions: GridFilterOptionsMap;
  ultraProcessedGridData: GridData;
  stagesLookUp: LookUp[];
  assignedToLookUp: LookUp[];
}

// Define the initial state using that type
const initialState: UltraProcessedDashboardDetail = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  taskScoreList: [],
  ultraProcessedFilterOptions: {},
  ultraProcessedGridData: {},
  stagesLookUp: [],
  assignedToLookUp: [],
};

export const ultraProcessedSlice = createSlice({
  name: 'ultraProcessed',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    clearError: (state) => {
      state.errorMsg = '';
    },
    // Use the PayloadAction type to declare the contents of `action.payload`
    additiveScoreFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.taskScoreList = [];
      state.status = SERVICE_STATUS.FAILED;
    },
    additivesFilterOptionsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.ultraProcessedFilterOptions = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    additivesGridDataFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.ultraProcessedGridData = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    stagesFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    stagesSucceeded: (state, action: PayloadAction<[]>) => {
      state.stagesLookUp = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    additiveScoreSucceeded: (
      state,
      action: PayloadAction<TaskScoreDetail[]>
    ) => {
      state.taskScoreList = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    additivesFilterOptionsSucceeded: (state, action) => {
      state.ultraProcessedFilterOptions = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    additivesGridDataSucceeded: (state, action) => {
      state.ultraProcessedGridData = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    additiveScoreInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.taskScoreList = [];
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    additivesFilterOptionsInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.ultraProcessedFilterOptions = {};
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    additivesGridDataInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    assignedToLookUpFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    assignedToLookUpSucceeded: (state, action: PayloadAction<[]>) => {
      state.assignedToLookUp = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    createTaskFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.status = SERVICE_STATUS.FAILED;
    },
    createTaskSucceeded: (state, action: PayloadAction<string>) => {
      state.successMsg = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
  },
});

export const {
  clearError,
  additiveScoreFailed,
  additiveScoreSucceeded,
  additiveScoreInProgress,
  additivesFilterOptionsFailed,
  additivesFilterOptionsSucceeded,
  additivesFilterOptionsInProgress,
  additivesGridDataFailed,
  additivesGridDataSucceeded,
  additivesGridDataInProgress,
  stagesFailed,
  stagesSucceeded,
  assignedToLookUpFailed,
  assignedToLookUpSucceeded,
  createTaskFailed,
  createTaskSucceeded,
} = ultraProcessedSlice.actions;

// The function below is called a thunk and allows us to perform async logic. It
// can be dispatched like a regular action: `dispatch(incrementAsync(10))`. This
// will call the thunk with the `dispatch` function as the first argument. Async
// code can then be executed and other actions can be dispatched
export const getAdditiveScoreList = () => async (dispatch: AppDispatch) => {
  dispatch(additiveScoreInProgress());
  const response = await AdditiveService.additiveDashboardCount();
  if (!response.status) {
    dispatch(additiveScoreFailed(response.message));
  } else {
    dispatch(additiveScoreSucceeded(response.data));
  }
};
export const getAdditivesFilters = () => async (dispatch: AppDispatch) => {
  dispatch(additiveScoreInProgress());
  const response = await AdditiveService.additivesFilterOptions();
  if (!response.status || !response.data.filterOptionsMap) {
    dispatch(additivesFilterOptionsFailed(response.message));
  } else {
    dispatch(additivesFilterOptionsSucceeded(response.data.filterOptionsMap));
  }
};

export const getAdditivesGridData =
  (filters) => async (dispatch: AppDispatch) => {
    dispatch(additivesGridDataInProgress());
    const response = await AdditiveService.additivesGridData(filters);
    if (!response.status) {
      dispatch(additivesGridDataFailed(response.message));
    } else {
      dispatch(additivesGridDataSucceeded(response.data));
      dispatch(setLeftMenu('additive-details'));
    }
  };

export const getAdditiveStages = () => async (dispatch: AppDispatch) => {
  const response = await AdditiveService.additiveStagesLookUp();
  if (!response.status) {
    dispatch(stagesFailed(response.message));
  } else {
    dispatch(stagesSucceeded(response.data));
  }
};
export const getAssignedToLookUp = () => async (dispatch: AppDispatch) => {
  const response = await AdditiveService.assignedToLookUp();
  if (!response.status) {
    dispatch(assignedToLookUpFailed(response.message));
  } else {
    dispatch(assignedToLookUpSucceeded(response.data));
  }
};
export const createAdditiveTasks =
  (taskFormData: TaskFormData, selectedRowList: [], callback: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    taskFormData.selectedRows = selectedRowList;
    taskFormData.dueDate = getTime(taskFormData.dueDate);

    const taskData: CreateAdditiveTask = {
      additiveId: 0,
    };
    if (taskFormData['assignedTo'].value) {
      taskData.assignedTo = taskFormData['assignedTo'].value;
    }

    if (taskFormData['stage'].value) {
      taskData.stage = taskFormData['stage'].value;
    }

    if (taskFormData.dueDate) {
      taskData.dueDate = taskFormData.dueDate;
    }

    if (taskFormData.comment) {
      taskData.comment = taskFormData.comment;
    }

    const taskDataArr: CreateAdditiveTask[] = [];
    taskFormData.selectedRows.map((rowData: GridRow) => {
      taskDataArr.push({ ...taskData, additiveId: rowData.id });
    });

    const response = await AdditiveService.createAdditiveTasks(taskDataArr);
    if (!response.status) {
      dispatch(createTaskFailed(response.message));
      dispatch(toastNotifyError(response.message, response.data));
    } else {
      dispatch(createTaskSucceeded(response.message));
      dispatch(toastNotifySucess(response.message));
      callback();
    }
  };

export const assignAdditiveTasks =
  (
    taskFormData: AdditiveTaskFormData,
    selectedRowList: [],
    callback?: VoidFunction
  ) =>
  async (dispatch: AppDispatch) => {
    taskFormData.selectedRows = selectedRowList;
    taskFormData.dueDate = getTime(taskFormData.dueDate);
    const taskData: AssignAdditiveTask = {
      additiveId: 0,
      assignedTo: 0,
    };
    if (taskFormData['assignedTo'].value) {
      taskData.assignedTo = taskFormData['assignedTo'].value;
    }

    if (taskFormData['workStatus'].value) {
      taskData.workStatus = taskFormData['workStatus'].value;
    }
    if (taskFormData['foodCategory'].value) {
      taskData.foodCategory = taskFormData['foodCategory'].value;
    }

    if (taskFormData.comment) {
      taskData.comment = taskFormData.comment;
    }
    if (taskFormData['dueDate']) {
      taskData.dueDate = taskFormData['dueDate'];
    }
    const taskDataArr: AssignAdditiveTask[] = [];
    taskFormData.selectedRows.map((rowData: GridRow) => {
      taskDataArr.push({ ...taskData, additiveId: rowData.id });
    });

    const response = await AdditiveService.assignAdditiveTasks(taskDataArr);
    if (!response.status) {
      dispatch(createTaskFailed(response.message));
      dispatch(toastNotifyError(response.message, response.data));
    } else {
      dispatch(createTaskSucceeded(response.message));
      dispatch(toastNotifySucess(response.message));
      callback && callback();
    }
  };

export default ultraProcessedSlice.reducer;
