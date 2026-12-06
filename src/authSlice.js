import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "auth",
  initialState: { ready: false, token: null, user: null },
  reducers: {
    signedIn(state, action) {
      state.ready = true;
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
    signedOut() {
      return { ready: true, token: null, user: null };
    },
  },
});

export const { signedIn, signedOut } = slice.actions;
export default slice.reducer;