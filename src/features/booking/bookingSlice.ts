import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "@/store/store";
import { SERVICES } from "./services";
export type Draft = { name: string; phone: string; service: string; date: string; notes: string };
const empty: Draft = { name: "", phone: "", service: SERVICES[0].id, date: "", notes: "" };
export const submitBooking = createAsyncThunk("booking/submit", async (_: void, { getState }) => {
  const r = await fetch("/api/bookings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify((getState() as RootState).booking.draft) });
  if (!r.ok) throw new Error("fail");
  return r.json();
});
const slice = createSlice({
  name: "booking",
  initialState: { draft: empty, status: "idle" as "idle" | "loading" | "done" | "error" },
  reducers: {
    setField: (s, a: PayloadAction<{ key: keyof Draft; value: string }>) => { s.draft[a.payload.key] = a.payload.value; s.status = "idle"; },
    reset: (s) => { s.draft = empty; s.status = "idle"; },
  },
  extraReducers: (b) => {
    b.addCase(submitBooking.pending, (s) => { s.status = "loading"; })
     .addCase(submitBooking.fulfilled, (s) => { s.status = "done"; s.draft = empty; })
     .addCase(submitBooking.rejected, (s) => { s.status = "error"; });
  },
});
export const { setField, reset } = slice.actions;
export default slice.reducer;
