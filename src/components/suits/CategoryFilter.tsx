"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectCategories,
  selectVisibleSuits,
  setCategory,
  setSort,
  SortKey,
} from "@/features/suits/suitsSlice";
import { ArrowUpDown, Sparkles } from "lucide-react";

export default function CategoryFilter() {
  const d = useAppDispatch();
  const cats = useAppSelector(selectCategories);
  const visible = useAppSelector(selectVisibleSuits);
  const { category, sort, items, status } = useAppSelector((s) => s.suits);

  return (
    <search
      aria-label="Filter and sort suit collection"
      className="px-3.5 pb-6 sm:px-6 sm:pb-8"
    >
      <div className="flex flex-col gap-3 rounded-2xl border border-amber-200/90 bg-white/85 p-3.5 shadow-sm backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:p-4">
        {/* Horizontal swipeable category pills on mobile, wrapped on desktop */}
        <div
          role="group"
          aria-label="Suit categories"
          className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          {cats.map((c) => {
            const active = c === category;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => d(setCategory(c))}
                className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900 sm:text-sm ${
                  active
                    ? "border-rose-900 bg-rose-900 text-amber-50 shadow-sm"
                    : "border-amber-200 bg-amber-50/70 text-rose-950 hover:border-rose-800 hover:bg-rose-50"
                }`}
              >
                {active && (
                  <Sparkles
                    className="size-3.5 text-amber-300"
                    aria-hidden="true"
                  />
                )}
                {c}
              </button>
            );
          })}
        </div>

        {/* Count & Sort Dropdown */}
        <div className="flex items-center justify-between gap-3 border-t border-amber-100 pt-2.5 sm:justify-end sm:border-t-0 sm:pt-0">
          {status === "done" && (
            <span className="text-xs font-medium text-rose-900/75">
              {visible.length} of {items.length} suits
            </span>
          )}
          <div className="relative flex items-center">
            <ArrowUpDown
              className="pointer-events-none absolute left-3 size-3.5 text-rose-800"
              aria-hidden="true"
            />
            <label htmlFor="suit-sort" className="visually-hidden">
              Sort suits
            </label>
            <select
              id="suit-sort"
              value={sort}
              onChange={(e) => d(setSort(e.target.value as SortKey))}
              className="min-h-10 cursor-pointer rounded-full border border-amber-300 bg-amber-50/80 py-1.5 pl-8 pr-4 text-xs font-semibold text-rose-950 transition hover:border-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900 sm:text-sm"
            >
              <option value="default">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>
        </div>
      </div>
    </search>
  );
}
