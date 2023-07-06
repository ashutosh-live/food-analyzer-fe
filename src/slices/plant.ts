import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '../store';
import * as PlantService from '../services/plant';

import {
  SERVICE_STATUS,
  GridData,
  GridFilterOptionsMap,
  TaskScoreDetail,
  LookUp,
  TaskFormData,
  GridRow,
  CreatePlantTask,
} from '../utils/types';
import { toastNotifyError, toastNotifySucess } from './toast';
import { getTime } from 'date-fns';
import { setLeftMenu } from './plantDetail';

// Define a type for the slice state
interface PlantDashboardDetail {
  status: SERVICE_STATUS;
  errorMsg: string;
  successMsg: string;
  taskScoreList: TaskScoreDetail[];
  plantsFilterOptions: GridFilterOptionsMap;
  plantsGridData: GridData;
  stagesLookUp: LookUp[];
  assignedToLookUp: LookUp[];
}

// Define the initial state using that type
const initialState: PlantDashboardDetail = {
  status: SERVICE_STATUS.IDLE,
  errorMsg: '',
  successMsg: '',
  taskScoreList: [],
  plantsFilterOptions: {},
  plantsGridData: {},
  stagesLookUp: [],
  assignedToLookUp: [],
};

export const plantSlice = createSlice({
  name: 'plant',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    clearError: (state) => {
      state.errorMsg = '';
    },
    // Use the PayloadAction type to declare the contents of `action.payload`
    plantScoreFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.taskScoreList = [];
      state.status = SERVICE_STATUS.FAILED;
    },
    plantsFilterOptionsFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.plantsFilterOptions = {};
      state.status = SERVICE_STATUS.FAILED;
    },
    plantsGridDataFailed: (state, action: PayloadAction<string>) => {
      state.errorMsg = action.payload;
      state.plantsGridData = {};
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
    plantScoreSucceeded: (state, action: PayloadAction<TaskScoreDetail[]>) => {
      state.taskScoreList = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    plantsFilterOptionsSucceeded: (state, action) => {
      state.plantsFilterOptions = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    plantsGridDataSucceeded: (state, action) => {
      state.plantsGridData = action.payload;
      state.status = SERVICE_STATUS.SUCCESS;
    },
    plantScoreInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.taskScoreList = [];
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    plantsFilterOptionsInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      state.plantsFilterOptions = {};
      state.status = SERVICE_STATUS.INPROGRESS;
    },
    plantsGridDataInProgress: (state) => {
      state.errorMsg = '';
      state.successMsg = '';
      // state.plantsGridData = {};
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
  plantScoreFailed,
  plantScoreSucceeded,
  plantScoreInProgress,
  plantsFilterOptionsFailed,
  plantsFilterOptionsSucceeded,
  plantsFilterOptionsInProgress,
  plantsGridDataFailed,
  plantsGridDataSucceeded,
  plantsGridDataInProgress,
  stagesFailed,
  stagesSucceeded,
  assignedToLookUpFailed,
  assignedToLookUpSucceeded,
  createTaskFailed,
  createTaskSucceeded,
} = plantSlice.actions;

// The function below is called a thunk and allows us to perform async logic. It
// can be dispatched like a regular action: `dispatch(incrementAsync(10))`. This
// will call the thunk with the `dispatch` function as the first argument. Async
// code can then be executed and other actions can be dispatched
export const getPlantScoreList = () => async (dispatch: AppDispatch) => {
  dispatch(plantScoreInProgress());
  const response = await PlantService.plantDashboardCount();
  if (!response.status) {
    dispatch(plantScoreFailed(response.message));
  } else {
    dispatch(plantScoreSucceeded(response.data));
  }
};

export const getPlantFilters = () => async (dispatch: AppDispatch) => {
  dispatch(plantScoreInProgress());
  const response = await PlantService.plantsFilterOptions();
  if (!response.status || !response.data) {
    dispatch(plantsFilterOptionsFailed(response.message));
  } else {
    dispatch(
      plantsFilterOptionsSucceeded({
        ...response.data.filterOptionsMap,
        assignedTo: {
          options: response.data.filterOptionsMap.assignedTo.options.map(
            (item) => (item.value === 7 ? { ...item, default: true } : item)
          ),
        },
      })
    );
  }
};

export const getPlantsGridData = (filters) => async (dispatch: AppDispatch) => {
  dispatch(plantsGridDataInProgress());
  const response = await PlantService.plantsGridData(filters);
  if (!response.status) {
    dispatch(plantsGridDataFailed(response.message));
  } else {
    dispatch(plantsGridDataSucceeded(response.data));
    dispatch(setLeftMenu('plant-details'));
  }
};

export const getPlantStages = () => async (dispatch: AppDispatch) => {
  const response = await PlantService.plantStagesLookUp();
  if (!response.status) {
    dispatch(stagesFailed(response.message));
  } else {
    dispatch(stagesSucceeded(response.data));
  }
};
export const getAssignedToLookUp = () => async (dispatch: AppDispatch) => {
  const response = await PlantService.assignedToLookUp();
  if (!response.status) {
    dispatch(assignedToLookUpFailed(response.message));
  } else {
    dispatch(assignedToLookUpSucceeded(response.data));
  }
};
export const createPlantTasks =
  (taskFormData: TaskFormData, selectedRowList: [], callback: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    taskFormData.selectedRows = selectedRowList;
    taskFormData.dueDate = getTime(taskFormData.dueDate);
    const taskData: CreatePlantTask = {
      plantId: [],
      assignedTo: +taskFormData['assignedTo'].value,
      stage: +taskFormData['stage'].value,
      comment: taskFormData.comment,
      dueDate: taskFormData.dueDate,
    };

    const taskDataArr = [];
    taskFormData.selectedRows.map((rowData: GridRow) => {
      taskDataArr.push({ ...taskData, plantId: rowData.id });
    });

    const response = await PlantService.createPlantTasks(taskDataArr);
    if (!response.status) {
      dispatch(createTaskFailed(response.message));
      dispatch(toastNotifyError(response.message));
    } else {
      dispatch(createTaskSucceeded(response.message));
      dispatch(toastNotifySucess(response.message));
      callback();
    }
  };

export default plantSlice.reducer;
