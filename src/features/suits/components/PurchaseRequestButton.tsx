"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertCircle, CheckCircle2, Loader2, ShoppingBag, X } from "lucide-react";

const fieldClass =
  "min-h-12 rounded-xl border-amber-300 bg-white px-3.5 text-base text-rose-950 placeholder:text-[#9c7f85] focus-visible:border-rose-900 focus-visible:ring-rose-900/20";

export default function PurchaseRequestButton({
  suitId,
  suitName,
  option,
  disabled,
  compact,
}: {
  suitId: string;
  suitName: string;
  option?: string;
  disabled?: boolean;
  /** Smaller pill for the mobile sticky bar */
  compact?: boolean;
}) {
  const uid = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [attempted, setAttempted] = useState(false);

  const nameOk = name.trim().length >= 2;
  const phoneOk = /^\d{10}$/.test(phone);

  const open = () => {
    setState("idle");
    setMessage("");
    setAttempted(false);
    document.body.style.overflow = "hidden";
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  // Restore page scroll when the dialog closes; clear the form after a successful send.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => {
      document.body.style.overflow = "";
      if (state === "done") {
        setName("");
        setPhone("");
        setNote("");
      }
    };
    d.addEventListener("close", onClose);
    return () => {
      d.removeEventListener("close", onClose);
      document.body.style.overflow = "";
    };
  }, [state]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAttempted(true);
    if (!nameOk || !phoneOk) return;

    setState("loading");
    try {
      const r = await fetch("/api/purchase-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ suitId, name, phone, note, option }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        setMessage(data?.error || "Something went wrong. Please try again.");
        setState("error");
        return;
      }
      setState("done");
    } catch {
      setMessage("Network error. Please try again.");
      setState("error");
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        disabled={disabled}
<<<<<<< HEAD
        className={
          compact
            ? "inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-rose-900 bg-white px-3 text-sm font-semibold text-rose-900 transition-all active:bg-rose-900 active:text-amber-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900 disabled:cursor-not-allowed disabled:opacity-50"
            : "inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2.5 rounded-full border-2 border-rose-900 bg-white px-7 py-3 text-base font-semibold text-rose-900 transition-all hover:bg-rose-900 hover:text-amber-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50"
        }
      >
        <ShoppingBag className={compact ? "size-4" : "size-5"} aria-hidden="true" />
        {compact ? "Request" : "Request to Purchase"}
=======
        className="inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full border-2 border-rose-900 bg-white px-7 py-3 text-base font-semibold text-rose-900 transition-all hover:bg-rose-900 hover:text-amber-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50"
      >
        <ShoppingBag className="size-5" aria-hidden="true" />
        Request to Purchase
>>>>>>> 25b4a25cc661cbf61680ffd68dd25d1635eed015
      </button>

      <dialog
        ref={dialogRef}
<<<<<<< HEAD
        aria-labelledby={`${uid}-title`}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        className="m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-md overflow-y-auto rounded-3xl border border-amber-200 bg-[#fffdf7] p-0 shadow-2xl backdrop:bg-rose-950/50"
=======
        aria-labelledby="purchase-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-amber-200 bg-[#fffdf7] p-0 shadow-2xl backdrop:bg-rose-950/50"
>>>>>>> 25b4a25cc661cbf61680ffd68dd25d1635eed015
      >
        <div className="p-5 sm:p-7">
          <div className="flex items-start justify-between gap-3">
            <div>
<<<<<<< HEAD
              <h2 id={`${uid}-title`} className="font-display text-2xl font-bold text-rose-950">
=======
              <h2 id="purchase-title" className="font-display text-2xl font-bold text-rose-950">
>>>>>>> 25b4a25cc661cbf61680ffd68dd25d1635eed015
                {state === "done" ? "Request Sent!" : "Request to Purchase"}
              </h2>
              {state !== "done" && (
                <p className="mt-1 text-xs text-[#6b4c53]">
                  {suitName}
                  {option ? ` · ${option}` : ""}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="rounded-full p-1.5 text-rose-900 transition hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-rose-900"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          {state === "done" ? (
            <div role="status" className="mt-5 space-y-4 text-center">
              <CheckCircle2 className="mx-auto size-14 text-emerald-600" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-[#5c3d44]">
                Thank you! Uma Joshi will call you on <strong>{"+91 " + phone}</strong> to
                confirm the price and arrange payment. No online payment is needed.
              </p>
              <Button
                type="button"
                onClick={close}
                className="h-11 rounded-full bg-rose-900 px-6 text-sm font-semibold text-amber-50 hover:bg-rose-800"
              >
                Done
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="mt-5 space-y-4">
              <div className="flex flex-col gap-1.5">
<<<<<<< HEAD
                <label htmlFor={`${uid}-name`} className="text-sm font-semibold text-rose-950">
                  Your Name <span className="text-rose-700" aria-hidden="true">*</span>
                </label>
                <Input
                  id={`${uid}-name`}
=======
                <label htmlFor="pr-name" className="text-sm font-semibold text-rose-950">
                  Your Name <span className="text-rose-700" aria-hidden="true">*</span>
                </label>
                <Input
                  id="pr-name"
>>>>>>> 25b4a25cc661cbf61680ffd68dd25d1635eed015
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Ananya Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={attempted && !nameOk}
                  className={fieldClass}
                />
                {attempted && !nameOk && (
                  <p className="flex items-center gap-1.5 text-xs font-medium text-red-700">
                    <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                    Please enter your name (at least 2 characters).
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
<<<<<<< HEAD
                <label htmlFor={`${uid}-phone`} className="text-sm font-semibold text-rose-950">
                  Phone Number <span className="text-rose-700" aria-hidden="true">*</span>
                </label>
                <Input
                  id={`${uid}-phone`}
=======
                <label htmlFor="pr-phone" className="text-sm font-semibold text-rose-950">
                  Phone Number <span className="text-rose-700" aria-hidden="true">*</span>
                </label>
                <Input
                  id="pr-phone"
>>>>>>> 25b4a25cc661cbf61680ffd68dd25d1635eed015
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  autoComplete="tel-national"
                  placeholder="9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  aria-invalid={attempted && !phoneOk}
                  className={fieldClass}
                />
                {attempted && !phoneOk && (
                  <p className="flex items-center gap-1.5 text-xs font-medium text-red-700">
                    <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                    Enter a valid 10-digit mobile number.
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
<<<<<<< HEAD
                <label htmlFor={`${uid}-note`} className="text-sm font-semibold text-rose-950">
                  Note <span className="font-normal text-[#6b4c53]">(Optional)</span>
                </label>
                <textarea
                  id={`${uid}-note`}
=======
                <label htmlFor="pr-note" className="text-sm font-semibold text-rose-950">
                  Note <span className="font-normal text-[#6b4c53]">(Optional)</span>
                </label>
                <textarea
                  id="pr-note"
>>>>>>> 25b4a25cc661cbf61680ffd68dd25d1635eed015
                  rows={2}
                  maxLength={500}
                  placeholder="Anything we should know?"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full rounded-xl border border-amber-300 bg-white p-3.5 text-base text-rose-950 placeholder:text-[#9c7f85] outline-none transition-colors focus-visible:border-rose-900 focus-visible:ring-3 focus-visible:ring-rose-900/20"
                />
              </div>

              <Button
                type="submit"
                disabled={state === "loading"}
                className="min-h-12 w-full rounded-full bg-rose-900 text-base font-semibold text-amber-50 shadow-lg shadow-rose-950/20 hover:bg-rose-800"
              >
                {state === "loading" ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  "Send Request"
                )}
              </Button>

              {state === "error" && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                >
                  <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                  <span>{message}</span>
                </div>
              )}
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
