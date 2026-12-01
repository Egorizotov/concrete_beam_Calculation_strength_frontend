import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { authApi } from '../../api/axios';
import type { AppDispatch } from '../store';

interface AuthState { isAuthenticated: boolean; username: string | null; loading: boolean; error: string | null }
const initialState: AuthState = { isAuthenticated: false, username: null, loading: false, error: null };
const authSlice = createSlice({
  name: 'auth', initialState,
  reducers: {
    loginStart(state) { state.loading = true; state.error = null; },
    loginSuccess(state, action: PayloadAction<string>) { state.isAuthenticated = true; state.username = action.payload; state.loading = false; },
    loginFailure(state, action: PayloadAction<string>) { state.loading = false; state.error = action.payload; },
    logout(state) { state.isAuthenticated = false; state.username = null; state.loading = false; state.error = null; },
  },
});
export const { loginStart, loginSuccess, loginFailure, logout } = authSlice.actions;

// По заданию авторизация выполняется обычным Axios, без createAsyncThunk.
export const loginUser = (username: string, password: string) => async (dispatch: AppDispatch) => {
  dispatch(loginStart());
  try {
    await authApi.post('/users/login', { user_username: username, user_password: password });
    dispatch(loginSuccess(username));
    // JWT/session должен устанавливаться сервером в Set-Cookie.
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Ошибка авторизации';
    dispatch(loginFailure(message));
    throw error;
  }
};
export const logoutUser = () => async (dispatch: AppDispatch) => {
  await authApi.post('/users/logout');
  dispatch(logout());
};
export default authSlice.reducer;
