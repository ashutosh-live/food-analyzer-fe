import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AppDispatch } from '../store';

interface Overlay {
  overlayStatus: boolean;
}
const initialState: Overlay = {
  overlayStatus: false,
};
export const overlaySlice = createSlice({
  name: 'overlay',
  initialState,
  reducers: {
    overlay: (state, action: PayloadAction<boolean>) => {
      state.overlayStatus = action.payload;
    },
  },
});
export const { overlay } = overlaySlice.actions;

export const showOverlay = () => async (dispatch: AppDispatch) => {
  dispatch(overlay(true));
  console.log('I am here');
};
export const hideOverlay = () => async (dispatch: AppDispatch) => {
  dispatch(overlay(false));
};

export default overlaySlice.reducer;
