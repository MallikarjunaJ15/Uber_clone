import { createSlice } from "@reduxjs/toolkit";
const captainSlice = createSlice({
  name: "captain",
  initialState: {
    captain: null,
  },
  reducers: {
    setCaptain: (state, action) => {
      state.captain = action.payload;
    },
  },
});
export const { setCaptain } = captainSlice.actions;
export default captainSlice.reducer;
