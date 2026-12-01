import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import type { BeamMark } from '../../types';
import { getPublishedMarks } from '../../data/mock';
import { loginSuccess, logout } from './authSlice';
import { mockMode } from '../../api/mode';
import { beamMarksApi, type MarkForm } from '../../api/beamMarksApi';

interface BeamMarksState { requestId?: string; items: BeamMark[]; loading: boolean; error: string | null; source: 'mock' | 'api' | null }
const initialState: BeamMarksState = { items: [], loading: false, error: null, source: null };

export const fetchBeamMarks = createAsyncThunk<{ items: BeamMark[]; source: 'mock' | 'api' }, void, { state: RootState }>(
  'beamMarks/fetch', async (_, { getState }) => {
    const state = getState();
    const filters = state.filters;
    const all = mockMode ? getPublishedMarks() :
      await beamMarksApi.list(filters.strengthFrom, filters.strengthTo, state.auth.isAuthenticated);
    const items = all.filter((mark) => {
      const price = mark.beam_mark_price ?? 0;
      const strength = mark.beam_mark_strength ?? 0;
      return mark.beam_mark_name.toLowerCase().includes(filters.name.trim().toLowerCase())
        && (filters.priceFrom === '' || price >= Number(filters.priceFrom))
        && (filters.priceTo === '' || price <= Number(filters.priceTo))
        && strength >= filters.strengthFrom && strength <= filters.strengthTo;
    }).sort((a, b) => (a.beam_mark_strength ?? 0) - (b.beam_mark_strength ?? 0));
    return { items, source: mockMode ? 'mock' : 'api' };
  }
);
export const createBeamMark = createAsyncThunk<BeamMark, MarkForm>(
  'beamMarks/create', async (payload) => beamMarksApi.create(payload)
);
export const deleteBeamMark = createAsyncThunk<number, number>(
  'beamMarks/delete', async (id) => beamMarksApi.remove(id)
);
export const likeBeamMark = createAsyncThunk(
  'beamMarks/like', async (mark: BeamMark) => beamMarksApi.like(mark.beam_mark_id, !!mark.is_liked)
);

const slice = createSlice({
  name: 'beamMarks', initialState, reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginSuccess, () => initialState)
      .addCase(logout, () => initialState)
      .addCase(fetchBeamMarks.pending, (state, action) => { state.requestId = action.meta.requestId; state.loading = true; state.error = null; })
      .addCase(fetchBeamMarks.fulfilled, (state, action) => { if (state.requestId !== action.meta.requestId) return; state.loading = false; state.items = action.payload.items; state.source = action.payload.source; })
      .addCase(fetchBeamMarks.rejected, (state, action) => { if (state.requestId !== action.meta.requestId) return; state.items = []; state.loading = false; state.error = action.error.message || 'Не удалось загрузить марки'; })
      .addCase(createBeamMark.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(createBeamMark.fulfilled, (state) => { state.loading = false; state.source = null; })
      .addCase(createBeamMark.rejected, (state, action) => { state.loading = false; state.error = action.error.message || 'Ошибка создания'; })
      .addCase(deleteBeamMark.pending, (state) => { state.loading = true; })
      .addCase(deleteBeamMark.fulfilled, (state, action) => { state.loading = false; state.items = state.items.filter((item) => item.beam_mark_id !== action.payload); })
      .addCase(deleteBeamMark.rejected, (state, action) => { state.loading = false; state.error = action.error.message || 'Ошибка удаления'; })
      .addCase(likeBeamMark.fulfilled, (state, action) => { const mark = state.items.find((m) => m.beam_mark_id === action.payload.id); if (mark) { mark.likes_count = action.payload.likes_count; mark.is_liked = action.payload.is_liked; } });
  },
});
export default slice.reducer;
