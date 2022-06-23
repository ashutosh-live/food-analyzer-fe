import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AppDispatch } from '../store';
import { ErrorOject } from '../utils/types';

interface ToastNotification {
  toastType: string;
  content: string;
  errors: ErrorOject[];
}
interface Toast {
  toastState: ToastNotification;
}
const initialState: Toast = {
  toastState: {
    toastType: '',
    content: '',
    errors: [],
  },
};
export const toastSlice = createSlice({
  name: 'toast',
  initialState,
  reducers: {
    clearState: (state) => {
      state.toastState.toastType = '';
      state.toastState.content = '';
    },
    notifySuccess: (state, action: PayloadAction<string>) => {
      state.toastState.toastType = 'success';
      state.toastState.content = action.payload;
    },
    notifyError: (state, action) => {
      state.toastState.toastType = 'error';
      state.toastState.content = action.payload.data;
      state.toastState.errors = action.payload.errors;
    },
  },
});
export const { clearState, notifySuccess, notifyError } = toastSlice.actions;
export const toastNotifySucess = (data: string) => (dispatch: AppDispatch) => {
  dispatch(notifySuccess(data));
};
export const toastNotifyError =
  (message: string, errors?: ErrorOject[]) => (dispatch: AppDispatch) => {
    dispatch(notifyError({ data: message, errors: errors }));
  };
export const removeNotification = () => (dispatch: AppDispatch) => {
  dispatch(clearState());
};
export default toastSlice.reducer;
