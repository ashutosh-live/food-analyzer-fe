import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AppDispatch } from '../store';
import Toast from '../components/ToastNotification';

interface ToastNotification {
  toastType: string;
  content: string;
}
interface Toast {
  toastState: ToastNotification;
}
const initialState: Toast = {
  toastState: {
    toastType: '',
    content: '',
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
    notifyError: (state, action: PayloadAction<string>) => {
      state.toastState.toastType = 'error';
      state.toastState.content = action.payload;
    },
  },
});
export const { clearState, notifySuccess, notifyError } = toastSlice.actions;
export const toastNotifySucess = (data: string) => (dispatch: AppDispatch) => {
  dispatch(notifySuccess(data));
};
export const toastNotifyError = (data: string) => (dispatch: AppDispatch) => {
  dispatch(notifyError(data));
};
export const removeNotification = () => (dispatch: AppDispatch) => {
  dispatch(clearState());
};
export default toastSlice.reducer;
