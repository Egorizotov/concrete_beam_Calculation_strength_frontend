import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
export interface FiltersState {
  name: string; priceFrom: string; priceTo: string;
  strengthFrom: number; strengthTo: number;
}
export const initialFilters: FiltersState = {
  name: '', priceFrom: '', priceTo: '', strengthFrom: 0, strengthTo: 50,
};
const filtersSlice = createSlice({
  name: 'filters', initialState: initialFilters,
  reducers: {
    setFilters(state, action: PayloadAction<Partial<FiltersState>>) {
      Object.assign(state, action.payload);
    },
    resetFilters: () => initialFilters,
  },
});
export const { setFilters, resetFilters } = filtersSlice.actions;
export default filtersSlice.reducer;
