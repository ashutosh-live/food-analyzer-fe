import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import Toast from '../components/Toast';

interface Toast {
  toastType: string;
  toastClass: string;
  data: object;
}
const initialState: Toast = {
  toastType: '',
  toastClass: '',
  data: {},
};
export const toastSlice = createSlice({
  name: 'toast',
  initialState,
  reducers: {
    clearState: (state) => {
      state.toastType = '';
      state.toastClass = '';
      state.data = {};
    },
    notify: (state, action: PayloadAction<object>) => {
      state.toastType = '';
      state.toastClass = '';
      state.data = action.payload;
    },
  },
});
export const { clearState, notify } = toastSlice.actions;
export const getNotify =
  (toastClass: string, data: object) => async (dispatch: AppDispatch) => {
    dispatch(notify(data));
  };
export const removeNotification = () => async (dispatch: AppDispatch) => {
  dispatch(clearState());
};
export default Toast;
