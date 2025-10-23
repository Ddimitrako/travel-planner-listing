import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { StayDataType } from "data/types";

interface SearchKeyedResults {
  key: string;
  page: number;
  pageSize: number;
  total: number;
  items: StayDataType[];
}

interface SearchResultsState {
  current?: SearchKeyedResults;
}

const initialState: SearchResultsState = {};

const searchResultsSlice = createSlice({
  name: "searchResults",
  initialState,
  reducers: {
    setResults(state, action: PayloadAction<SearchKeyedResults>) {
      state.current = action.payload;
    },
    clearResults(state) {
      state.current = undefined;
    },
    setPage(state, action: PayloadAction<number>) {
      if (state.current) {
        state.current.page = action.payload;
      }
    },
  },
});

export const { setResults, clearResults, setPage } = searchResultsSlice.actions;
export default searchResultsSlice.reducer;

