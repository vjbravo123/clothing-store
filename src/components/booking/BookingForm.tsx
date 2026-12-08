"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { setField, submitBooking, reset, Draft } from "@/features/booking/bookingSlice";
import { SERVICES } from "@/features/booking/services";
import ServicePicker from "./ServicePicker";
import { AlertCircle, CalendarCheck, Loader2, RotateCcw } from "lucide-react";

type FieldErrors = Partial<Record<"name" | "phone" | "date", string>>;

export default function BookingForm() {
  const d = useAppDispatch();
  const { draft, status } = useAppSelector((s) => s.booking);
  const searchParams = useSearchParams();
  const appliedParamsRef = useRef(false);

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submittedAttempt, setSubmittedAttempt] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  // Today's local YYYY-MM-DD so past dates are never selectable
  const today = useMemo(() => {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    return new Date(now.getTime() - offset * 60_000)
      .toISOString()
      .split("T")[0];
  }, []);

  // Pre-fill service / suit note when arriving from a card or service link
  useEffect(() => {
    if (appliedParamsRef.current) return;
    const svc = searchParams.get("service");
    const suit = searchParams.get("suit");

    if (svc && SERVICES.some((s) => s.id === svc)) {
      d(setField({ key: "service", value: svc }));
    }
    if (suit && !draft.notes) {
      d(
        setField({
          key: "notes",
          value: `Interested in custom stitching/fitting for: ${suit}.`,
        })
      );
    }
    if (svc || suit) appliedParamsRef.current = true;
  }, [searchParams, d, draft.notes]);

  const errors: FieldErrors = useMemo(() => {
    const e: FieldErrors = {};
    if (!draft.name.trim() || draft.name.trim().length < 2) {
      e.name = "Please enter your full name (at least 2 characters).";
    }
    if (!/^\d{10}$/.test(draft.phone)) {
      e.phone = "Enter a valid 10-digit mobile number (digits only).";
    }
    if (!draft.date) {
      e.date = "Please choose a preferred appointment date.";
    } else if (draft.date < today) {
      e.date = "Please choose today or an upcoming date.";
    }
    return e;
  }, [draft.name, draft.phone, draft.date, today]);

  const showError = (field: keyof FieldErrors) =>
    Boolean((touched[field] || submittedAttempt) && errors[field]);

  const handleChange =
    (key: keyof Draft) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      let value = e.target.value;
      if (key === "phone") {
        value = value.replace(/\D/g, "").slice(0, 10);
      }
      d(setField({ key, value }));
    };

  const handleBlur = (field: keyof FieldErrors) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedAttempt(true);

    if (errors.name) {
      nameRef.current?.focus();
      return;
    }
    if (errors.phone) {
      phoneRef.current?.focus();
      return;
    }
    if (errors.date) {
      dateRef.current?.focus();
      return;
    }

    d(submitBooking());
  };

  if (status === "done") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="mx-auto max-w-xl rounded-3xl border border-emerald-200 bg-[#fffdf7] p-8 text-center shadow-xl shadow-rose-950/10"
      >
        {/* Animated SVG Checkmark */}
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-emerald-50">
          <svg
            viewBox="0 0 60 60"
            className="size-16"
            aria-hidden="true"
          >
            <circle
              cx="30"
              cy="30"
              r="26"
              fill="none"
              stroke="#15803d"
              strokeWidth="3.2"
              className="animate-ring-draw"
            />
            <path
              d="M19 31 L27 39 L42 22"
              fill="none"
              stroke="#15803d"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-tick-draw"
            />
          </svg>
        </div>

        <h2 className="font-display mt-5 text-3xl font-bold text-rose-950">
          Appointment Booked!
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#5c3d44]">
          Thank you for choosing Silai Studio. Master tailor Uma Joshi will
          review your details and call you shortly to confirm your slot in
          Lajpat Nagar, Sahibabad.
        </p>

        <Button
          type="button"
          onClick={() => {
            setTouched({});
            setSubmittedAttempt(false);
            d(reset());
          }}
          className="mt-6 h-11 rounded-full bg-rose-900 px-6 text-sm font-semibold text-amber-50 hover:bg-rose-800"
        >
          <RotateCcw className="mr-2 size-4" aria-hidden="true" />
          Book another appointment
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="booking-form-title"
      className="mx-auto w-full max-w-xl space-y-6 rounded-3xl border border-amber-200/90 bg-[#fffdf9] p-4 shadow-lg shadow-rose-950/5 sm:p-7"
    >
      <div className="border-b border-amber-100 pb-4">
        <h2
          id="booking-form-title"
          className="font-display text-2xl font-bold text-rose-950"
        >
          Appointment Details
        </h2>
        <p className="mt-1 text-xs text-[#6b4c53]">
          All fields marked with * are required so we can call to confirm.
        </p>
      </div>

      <ServicePicker />

      <div className="space-y-5">
        {/* Name */}
        <div className="boutique-field flex flex-col gap-1.5">
          <label
            htmlFor="booking-name"
            className="text-sm font-semibold text-rose-950"
          >
            Your Full Name{" "}
            <span className="text-rose-700" aria-hidden="true">
              *
            </span>
          </label>
          <Input
            ref={nameRef}
            id="booking-name"
            name="name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            enterKeyHint="next"
            placeholder="e.g. Ananya Sharma"
            value={draft.name}
            onChange={handleChange("name")}
            onBlur={handleBlur("name")}
            aria-invalid={showError("name")}
            aria-describedby={showError("name") ? "name-error" : undefined}
            className="min-h-12 rounded-xl border-amber-300 bg-white px-3.5 text-base text-rose-950 placeholder:text-[#9c7f85] focus-visible:border-rose-900 focus-visible:ring-rose-900/20"
          />
          {showError("name") && (
            <p
              id="name-error"
              className="flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        {/* 10-Digit Phone */}
        <div className="boutique-field flex flex-col gap-1.5">
          <label
            htmlFor="booking-phone"
            className="text-sm font-semibold text-rose-950"
          >
            Phone Number{" "}
            <span className="text-rose-700" aria-hidden="true">
              *
            </span>
          </label>
          <span id="phone-hint" className="text-xs text-[#6b4c53]">
            10-digit Indian mobile number (for WhatsApp &amp; confirmation call)
          </span>
          <Input
            ref={phoneRef}
            id="booking-phone"
            name="phone"
            type="tel"
            required
            inputMode="numeric"
            pattern="\d{10}"
            maxLength={10}
            autoComplete="tel-national"
            enterKeyHint="next"
            placeholder="9876543210"
            value={draft.phone}
            onChange={handleChange("phone")}
            onBlur={handleBlur("phone")}
            aria-invalid={showError("phone")}
            aria-describedby={
              showError("phone") ? "phone-hint phone-error" : "phone-hint"
            }
            className="min-h-12 rounded-xl border-amber-300 bg-white px-3.5 text-base tracking-wide text-rose-950 placeholder:text-[#9c7f85] focus-visible:border-rose-900 focus-visible:ring-rose-900/20"
          />
          {showError("phone") && (
            <p
              id="phone-error"
              className="flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        {/* Preferred Date */}
        <div className="boutique-field flex flex-col gap-1.5">
          <label
            htmlFor="booking-date"
            className="text-sm font-semibold text-rose-950"
          >
            Preferred Date{" "}
            <span className="text-rose-700" aria-hidden="true">
              *
            </span>
          </label>
          <Input
            ref={dateRef}
            id="booking-date"
            name="date"
            type="date"
            required
            min={today}
            value={draft.date}
            onChange={handleChange("date")}
            onBlur={handleBlur("date")}
            aria-invalid={showError("date")}
            aria-describedby={showError("date") ? "date-error" : undefined}
            className="min-h-12 rounded-xl border-amber-300 bg-white px-3.5 text-base text-rose-950 focus-visible:border-rose-900 focus-visible:ring-rose-900/20"
          />
          {showError("date") && (
            <p
              id="date-error"
              className="flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.date}</span>
            </p>
          )}
        </div>

        {/* Notes */}
        <div className="boutique-field flex flex-col gap-1.5">
          <label
            htmlFor="booking-notes"
            className="text-sm font-semibold text-rose-950"
          >
            Design Notes &amp; Fabric Details{" "}
            <span className="font-normal text-[#6b4c53]">(Optional)</span>
          </label>
          <textarea
            id="booking-notes"
            name="notes"
            rows={3}
            placeholder="Share neckline style, sleeve length, fabric type, or event date..."
            value={draft.notes}
            onChange={handleChange("notes")}
            className="min-h-24 w-full rounded-xl border border-amber-300 bg-white p-3.5 text-base text-rose-950 placeholder:text-[#9c7f85] transition-colors outline-none focus-visible:border-rose-900 focus-visible:ring-3 focus-visible:ring-rose-900/20"
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={status === "loading"}
        className="min-h-12 w-full rounded-full bg-rose-900 text-base font-semibold text-amber-50 shadow-lg shadow-rose-950/20 transition-all hover:bg-rose-800"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="mr-2 size-4 animate-spin" aria-hidden="true" />
            Confirming Request…
          </>
        ) : (
          <>
            <CalendarCheck className="mr-2 size-4" aria-hidden="true" />
            Book Appointment
          </>
        )}
      </Button>

      {status === "error" && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          <span>Something went wrong while saving. Please try again.</span>
        </div>
      )}
    </form>
  );
}
