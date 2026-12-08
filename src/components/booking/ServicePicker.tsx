"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setField } from "@/features/booking/bookingSlice";
import { SERVICES } from "@/features/booking/services";
import ServiceIcon from "@/components/svg/ServiceIcon";
import { CheckCircle2 } from "lucide-react";

export default function ServicePicker() {
  const d = useAppDispatch();
  const current = useAppSelector((s) => s.booking.draft.service);

  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-semibold text-rose-950">
        Choose Tailoring Service <span className="text-rose-700" aria-hidden="true">*</span>
      </legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {SERVICES.map((s) => {
          const selected = current === s.id;
          return (
            <button
              key={s.id}
              type="button"
              aria-pressed={selected}
              onClick={() => d(setField({ key: "service", value: s.id }))}
              className={`relative flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900 ${
                selected
                  ? "border-rose-900 bg-rose-50/90 ring-2 ring-rose-900/80 shadow-sm"
                  : "border-amber-200 bg-white hover:border-rose-400 hover:bg-amber-50/40"
              }`}
            >
              <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl border border-amber-200/80 bg-amber-50">
                <ServiceIcon name={s.icon} className="size-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-rose-950">
                  {s.id}
                </span>
                <span className="mt-0.5 block text-xs leading-snug text-[#6b4c53]">
                  {s.desc}
                </span>
                <span className="mt-1.5 inline-block text-[11px] font-semibold text-amber-800">
                  From {s.startingAt} · {s.turnaround}
                </span>
              </span>
              {selected && (
                <CheckCircle2
                  className="size-4 shrink-0 text-rose-900"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
