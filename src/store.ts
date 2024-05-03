import { combineReducers } from 'redux';
import { configureStore } from '@reduxjs/toolkit';
import storage from 'redux-persist/lib/storage';
import {
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';

import type { AnyAction } from 'redux';
import authReducer from './slices/auth';
import plantReducer from './slices/plant';
import additiveReducer from './slices/additive';
import plantDetailReducer from './slices/plantDetail';
import passwordReducer from './slices/password';
import toastReducer from './slices/toast';
import dataGridReducer from './slices/dataGrid';
import additiveDetail from './slices/additiveDetail';
import overlayReducer from './slices/Overlay';
import userReducer from './slices/user';
import supplierReducer from './slices/suppliers';
import reportReducer from './slices/report';
import gene from './slices/gene';
import protein from './slices/protein';
import animalBasedReducer from './slices/animalBased';
import ultraProcessedReducer from './slices/ultraProcessed';
import additiveAssignmentReducer from './slices/additiveAssignment';
import dashboardReducer from './slices/dashboard';
import linkPreparationReducer from './slices/linkPreparation';

const persistConfig = {
  key: 'root',
  storage,
};

const appReducer = combineReducers({
  auth: authReducer,
  plant: plantReducer,
  additive: additiveReducer,
  plantDetail: plantDetailReducer,
  password: passwordReducer,
  toast: toastReducer,
  dataGrid: dataGridReducer,
  additiveDetail: additiveDetail,
  overlay: overlayReducer,
  user: userReducer,
  suppliers: supplierReducer,
  report: reportReducer,
  gene: gene,
  protein:protein,
  animalBased: animalBasedReducer,
  ultraProcessed: ultraProcessedReducer,
  additiveAssignment: additiveAssignmentReducer,
  dashboard: dashboardReducer,
  linkPreparation: linkPreparationReducer,
});

const rootReducer = (state: any, action: AnyAction) => {
  if (action.type === 'auth/logout') {
    // for all keys defined in your persistConfig(s)
    localStorage.removeItem('persist:root');

    return appReducer(undefined, action);
  }
  return appReducer(state, action);
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
