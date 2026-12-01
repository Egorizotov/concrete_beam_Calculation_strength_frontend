import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import filtersReducer from './slices/filtersSlice';
import beamMarksReducer from './slices/beamMarksSlice';

export const store = configureStore({
  reducer: { auth: authReducer, filters: filtersReducer, beamMarks: beamMarksReducer },
  // configureStore подключает redux-thunk и Redux DevTools автоматически.
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
