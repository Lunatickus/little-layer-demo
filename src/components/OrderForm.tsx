"use client";

import { useEffect, useState, type FormEvent } from "react";
import { site } from "@/content/site";

// Set NEXT_PUBLIC_WEB3FORMS_KEY (free at web3forms.com) to deliver requests
// to the bakery's inbox. Without it the form runs in demo mode.
const FORM_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const field =
  "w-full rounded-xl border border-cream/15 bg-ink px-4 py-3 text-base text-cream placeholder:text-muted/60 focus:border-butter focus:outline-none";

function minDate() {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  return d.toISOString().slice(0, 10);
}

export default function OrderForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [min, setMin] = useState<string>();

  useEffect(() => setMin(minDate()), []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!data.phone && !data.email) {
      setError("Add a phone number or an email so we can send your quote.");
      return;
    }
    setError("");
    if (!FORM_KEY) {
      setState("done");
      return;
    }
    setState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: FORM_KEY, subject: `Cake request from ${data.name}`, ...data }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div role="status" className="rounded-[2rem] bg-surface p-8 sm:p-10">
        <h3 className="text-3xl">Request received</h3>
        <p className="mt-3 max-w-prose text-muted">
          We’ll reply within one working day with a sketch and a final price. If your date is close, call us on{" "}
          {site.phoneDisplay}.
        </p>
        {!FORM_KEY && (
          <p className="mt-4 rounded-xl bg-butter/15 px-4 py-3 text-sm text-butter">
            This is a demo, so nothing was sent. On a live site this request goes straight to the bakery’s inbox.
          </p>
        )}
        <button type="button" onClick={() => setState("idle")} className="mt-6 font-semibold underline underline-offset-4">
          Start another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[2rem] bg-surface p-6 sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block font-semibold">Your name</span>
          <input required name="name" autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="mb-1.5 block font-semibold">Date you need it</span>
          <input required type="date" name="date" min={min} className={field} />
        </label>
        <label className="block">
          <span className="mb-1.5 block font-semibold">Flavor</span>
          <select name="flavor" className={field} defaultValue={site.order.flavors[0]}>
            {site.order.flavors.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block font-semibold">Size</span>
          <select name="size" className={field} defaultValue={site.order.sizes[1].label}>
            {site.order.sizes.map((s) => (
              <option key={s.label}>{s.label}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block font-semibold">Phone</span>
          <input type="tel" name="phone" autoComplete="tel" className={field} />
        </label>
        <label className="block">
          <span className="mb-1.5 block font-semibold">Email</span>
          <input type="email" name="email" autoComplete="email" className={field} />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block font-semibold">What should it look like?</span>
          <textarea
            name="notes"
            rows={4}
            placeholder="Colors, writing on top, the occasion. A link to a photo you like helps too."
            className={field}
          />
        </label>
      </div>

      {error && (
        <p role="alert" className="mt-4 font-semibold text-rasp">
          {error}
        </p>
      )}
      {state === "error" && (
        <p role="alert" className="mt-4 font-semibold text-rasp">
          The request didn’t go through. Check your connection and try again, or call {site.phoneDisplay}.
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={state === "sending"}
          className="rounded-full bg-rasp px-7 py-3.5 font-semibold text-white transition-colors hover:bg-rasp-dark disabled:opacity-60"
        >
          {state === "sending" ? "Sending request…" : "Send request"}
        </button>
        <p className="text-sm text-muted">Free quote, no deposit until you approve the sketch.</p>
      </div>
    </form>
  );
}
