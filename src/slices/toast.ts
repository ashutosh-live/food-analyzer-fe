import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AppDispatch } from '../store';
import Toast from '../components/ToastNotification';

interface ToastNotification {
  toastType: string;
  toastClass: string;
  data: object;
}
interface Toast {
  toastState: ToastNotification;
}
const initialState: Toast = {
  toastState: {
    toastClass: '',
    toastType: '',
    data: {},
  },
};
export const toastSlice = createSlice({
  name: 'toast',
  initialState,
  reducers: {
    clearState: (state) => {
      state.toastState.toastType = '';
      state.toastState.toastClass = '';
      state.toastState.data = {};
    },
    notifySuccess: (state, action: PayloadAction<object>) => {
      state.toastState.toastType = 'notify';
      state.toastState.toastClass = 'success';
      state.toastState.data = action.payload;
    },
    notifyError: (state, action: PayloadAction<object>) => {
      state.toastState.toastType = 'notify';
      state.toastState.toastClass = 'error';
      state.toastState.data = action.payload;
    },
  },
});
export const { clearState, notifySuccess, notifyError } = toastSlice.actions;
export const toastNotify = (data: object) => (dispatch: AppDispatch) => {
  console.log('I am here');
  dispatch(notifySuccess(data));
};
export const removeNotification = () => (dispatch: AppDispatch) => {
  dispatch(clearState());
};
export default toastSlice.reducer;
