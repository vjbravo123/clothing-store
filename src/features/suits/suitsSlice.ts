import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "@/store/store";
export type Suit = { _id: string; name: string; category: string; fabric?: string; description?: string; image?: string; images?: string[]; price: number; discountPrice?: number; inStock?: boolean };
export type SortKey = "default" | "low" | "high" | "discount";
export const fetchSuits = createAsyncThunk("suits/fetch", async () => {
  const r = await fetch("/api/suits");
  if (!r.ok) throw new Error("fail");
  return (await r.json()) as Suit[];
});
const slice = createSlice({
  name: "suits",
  initialState: { items: [] as Suit[], status: "idle" as "idle" | "loading" | "done" | "error", category: "All", sort: "default" as SortKey },
  reducers: {
    setCategory: (s, a: PayloadAction<string>) => { s.category = a.payload; },
    setSort: (s, a: PayloadAction<SortKey>) => { s.sort = a.payload; },
  },
  extraReducers: (b) => {
    b.addCase(fetchSuits.pending, (s) => { s.status = "loading"; })
     .addCase(fetchSuits.fulfilled, (s, a) => { s.items = a.payload; s.status = "done"; })
     .addCase(fetchSuits.rejected, (s) => { s.status = "error"; });
  },
});
export const { setCategory, setSort } = slice.actions;
export default slice.reducer;

const final = (s: Suit) => s.discountPrice ?? s.price;
const pct = (s: Suit) => (s.discountPrice ? 1 - s.discountPrice / s.price : 0);
export const selectCategories = (st: RootState) => ["All", ...Array.from(new Set(st.suits.items.map((i) => i.category)))];
export const selectVisibleSuits = (st: RootState) => {
  const { items, category, sort } = st.suits;
  const list = items.filter((i) => category === "All" || i.category === category);
  if (sort === "low") return [...list].sort((a, b) => final(a) - final(b));
  if (sort === "high") return [...list].sort((a, b) => final(b) - final(a));
  if (sort === "discount") return [...list].sort((a, b) => pct(b) - pct(a));
  return list;
};
