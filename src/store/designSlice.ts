import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { DesignState } from '../types';

const initialState: DesignState = {
  selectedTileId: null,
  grid: Array(7).fill(null).map(() => Array(7).fill(null)), // Сетка 7x7
};

const designSlice = createSlice({
  name: 'design',
  initialState,
  reducers: {
    selectTile: (state, action: PayloadAction<string>) => {
      state.selectedTileId = action.payload;
    },
    placeTile: (state, action: PayloadAction<{ row: number; col: number }>) => {
      const { row, col } = action.payload;
      if (state.selectedTileId) {
        state.grid[row][col] = state.grid[row][col] === state.selectedTileId ? null : state.selectedTileId;
      }
    },
    clearGrid: (state) => {
      state.grid = Array(7).fill(null).map(() => Array(7).fill(null));
    },
  },
});

export const { selectTile, placeTile, clearGrid } = designSlice.actions;
export default designSlice.reducer;