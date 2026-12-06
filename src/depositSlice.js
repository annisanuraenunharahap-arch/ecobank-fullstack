import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api, ApiError } from "./api";
import { signedOut } from "./authSlice";
import { clearToken } from "./session";

// job: { method: "GET"|"POST"|"PUT"|"DELETE", id?, data? }
export const runDeposit = createAsyncThunk("deposit/run", async (job, ctx) => {
  const token = ctx.getState().auth.token;
  if (!token) throw new Error("Login dahulu");
  try {
    if (job.method !== "GET") {
      const suffix = job.id ? `/${job.id}` : "";
      await api("/api/deposits" + suffix, job.method, job.data, token);
    }
    return await api("/api/deposits", "GET", undefined, token);
  } catch (err) {
    if (err instanceof ApiError && err.status === 401 &&
        ctx.getState().auth.token === token) {
      try { await clearToken(); } finally { ctx.dispatch(signedOut()); }
    }
    throw err;
  }
});

const empty = { entries: [], busy: false, error: "", requestId: "" };

const slice = createSlice({
  name: "deposit",
  initialState: empty,
  reducers: {},
  extraReducers: (b) => b
    .addCase(signedOut, () => empty)
    .addCase(runDeposit.pending, (s, a) => {
      s.busy = true; s.error = ""; s.requestId = a.meta.requestId;
    })
    .addCase(runDeposit.fulfilled, (s, a) => {
      if (s.requestId !== a.meta.requestId) return;
      s.entries = a.payload; s.busy = false;
    })
    .addCase(runDeposit.rejected, (s, a) => {
      if (s.requestId !== a.meta.requestId) return;
      s.busy = false; s.error = a.error.message || "Request gagal";
    }),
});

export default slice.reducer;