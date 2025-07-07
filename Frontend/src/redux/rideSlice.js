import { createSlice } from "@reduxjs/toolkit";
import reducer from "./userSlice";

const rideslice = createSlice({
  name: "ride",
  initialState: {
    rides: null,
  },
  reducers: {
    setRide: (state, action) => {
      state.rides = action.payload;
    },
  },
});
export const { setRide } = rideslice.actions;
export default rideslice.reducer;
