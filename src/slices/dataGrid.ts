import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// import type { RootState, AppDispatch } from '../store';

import { GRID_FILTER_TYPE, SORT_ORDER, GridFilter } from '../utils/types';

const pickPageNums = (
  paginationLimit: number,
  totalResultCount = 0,
  limit: number,
  currentPage = 1,
  selectedPage = 1
) => {
  const totalPages = Math.ceil(totalResultCount / limit);

  if (totalPages <= paginationLimit)
    return Array.from(Array(totalPages), (e, i) => i + 1);

  if (selectedPage <= currentPage) {
    if (selectedPage - paginationLimit < 1)
      return Array.from(Array(paginationLimit), (e, i) => i + 1);

    return Array.from(
      Array(paginationLimit),
      (e, i) => i + selectedPage - paginationLimit + 2
    );
  }

  return Array.from(
    Array(
      selectedPage + paginationLimit - 1 > totalPages
        ? totalPages - selectedPage + 2
        : paginationLimit
    ),
    (e, i) => i + selectedPage - 1
  );
};

type SingleDataGridState = {
  page: number;
  pageNums: number[];
  totalResultCount: number;
  searchString: string;
  showFilters: boolean;
  searchColumnList: GridFilter[];
  selectedFilters: Record<
    string,
    {
      type: GRID_FILTER_TYPE;
      value: {
        start?: string;
        end?: string;
        label?: string;
        value?: string;
      };
    }
  >;
  sortOrder: SORT_ORDER;
  sortKey: string | null;
};

// Define a type for the slice state
type DataGridState = Record<string, SingleDataGridState | never>;

// Define the initial state using that type
const initialState: DataGridState = {};

export const dataGridSlice = createSlice({
  name: 'dataGrid',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    removeGridSelections: (state, action: PayloadAction<string>) => {
      delete state[action.payload]; // action.payload -> dataGridID, not used as pf now.
    },
    manageResultCountUpdate: (state, action) => {
      const { dataGridID, paginationLimit, limit, totalResultCount } =
        action.payload;
      if (
        totalResultCount > -1 &&
        state[dataGridID] &&
        totalResultCount !== state[dataGridID].totalResultCount
      ) {
        const page = 1;
        const pageNums = pickPageNums(
          paginationLimit,
          totalResultCount,
          limit,
          state[dataGridID]?.page,
          page
        );
        state[dataGridID] = {
          ...state[dataGridID],
          page,
          pageNums,
          totalResultCount,
        };
      }
    },
    setGridSelections: (state, action) => {
      const {
        paginationLimit,
        totalResultCount,
        limit,
        dataGridID,
        updatedSelections,
      } = action.payload;
      updatedSelections.pageNums = pickPageNums(
        paginationLimit,
        state[dataGridID]?.totalResultCount || totalResultCount,
        limit,
        state[dataGridID]?.page,
        updatedSelections.page
      );

      state[dataGridID] = {
        ...(state[dataGridID] || {}),
        ...updatedSelections,
      };
    },
  },
});

export const { manageResultCountUpdate, setGridSelections } =
  dataGridSlice.actions;

// The function below is called a thunk and allows us to perform async logic. It
// can be dispatched like a regular action: `dispatch(incrementAsync(10))`. This
// will call the thunk with the `dispatch` function as the first argument. Async
// code can then be executed and other actions can be dispatched
// export const forgotPassword =
//   (email: string) => async (dispatch: AppDispatch) => {
//     dispatch(loginInProgress());
//     const response = await AuthService.forgotPassword(email);
//     if (!response.status) {
//       dispatch(loginFailed(response.message));
//     } else {
//       // dispatch(forgotPasswordResult(response));
//     }
//   };

// // Other code such as selectors can use the imported `RootState` type
// export const selectAuthStatus = (state: RootState) => state.auth.status;

export default dataGridSlice.reducer;
