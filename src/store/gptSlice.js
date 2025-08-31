import { createSlice } from "@reduxjs/toolkit";

const gptSlice = createSlice({
  name: "gpt",
  initialState: {
    showGPTSearchPage: false,
  },
  reducers: {
    toggleGPTSearchView: (state) => {
      state.showGPTSearchPage = !state.showGPTSearchPage;
    },
  },
});

export const { toggleGPTSearchView } = gptSlice.actions;
export default gptSlice.reducer;
