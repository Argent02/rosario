"use client";

import { useState, FormEvent } from "react";
import RevealOnScroll from "./RevealOnScroll";

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
}

const TIME_SLOTS = [
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
];

function getDefaultDatePlaceholder() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    firstName: "",
    lastName: "",
    email: "",
    date: "",
    time: "",
    guests: "",
    requests: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  function update(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!form.time) {
      setStatus("error");
      setMessage("Please select a preferred time.");
      return;
    }
    if (!form.guests) {
      setStatus("error");
      setMessage("Please select number of guests.");
      return;
    }

    setStatus("submitting");

    const payload = {
      name: [form.firstName, form.lastName].filter(Boolean).join(" ").trim(),
      email: form.email,
      date: form.date,
      time: form.time,
      guests: form.guests,
      requests: form.requests || undefined,
    };

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setMessage(data.message);
        setForm({
          firstName: "",
          lastName: "",
          email: "",
          date: "",
          time: "",
          guests: "",
          requests: "",
        });
      } else {
        setStatus("error");
        setMessage(data.error);
      }
    } catch {
      setStatus("error");
      setMessage("Could not connect. Please try again later.");
    }
  }

  const inputClass =
    "w-full h-[48px] bg-warm-gray/50 border border-warm-gray text-cream px-4 py-3 rounded-sm focus:outline-none focus:border-gold/50 focus-visible:ring-1 focus-visible:ring-gold/50 transition-colors placeholder:text-cream/20 appearance-none";

  return (
    <section
      id="contact"
      aria-label="Reservations"
      className="py-24 md:py-32 px-6 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(201,169,110,0.08)_0%,_transparent_70%)]" />

      <div className="relative max-w-3xl mx-auto text-center">
        <RevealOnScroll>
          <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">
            Reservations
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-6">
            Lock In Your Table
          </h2>
          <p className="text-cream/60 text-lg mb-12 max-w-xl mx-auto">
            We fill up fast, especially weekends. Grab your spot or call us
            directly for groups of 6+.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={150}>
          <div className="bg-dark-lighter border border-warm-gray/50 rounded-sm p-8 md:p-12">
            {status === "success" ? (
              <div className="py-12 text-center" role="status">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gold/10 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-gold"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl text-cream mb-3">
                  Thank You!
                </h3>
                <p className="text-cream/60 mb-8">{message}</p>
                <button
                  onClick={() => setStatus("idle")}
                  className="px-8 py-3 border border-gold text-gold uppercase tracking-wider text-sm rounded-sm hover:bg-gold hover:text-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-dark-lighter transition-colors duration-300 cursor-pointer"
                >
                  Make Another Reservation
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-6"
                aria-label="Reservation request form"
                noValidate
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="res-first"
                      className="block text-cream/60 text-sm uppercase tracking-wider mb-2 text-left"
                    >
                      First Name
                    </label>
                    <input
                      id="res-first"
                      type="text"
                      required
                      autoComplete="given-name"
                      value={form.firstName}
                      onChange={(e) => update("firstName", e.target.value)}
                      placeholder="First name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="res-last"
                      className="block text-cream/60 text-sm uppercase tracking-wider mb-2 text-left"
                    >
                      Last Name
                    </label>
                    <input
                      id="res-last"
                      type="text"
                      required
                      autoComplete="family-name"
                      value={form.lastName}
                      onChange={(e) => update("lastName", e.target.value)}
                      placeholder="Last name"
                      className={inputClass}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label
                      htmlFor="res-email"
                      className="block text-cream/60 text-sm uppercase tracking-wider mb-2 text-left"
                    >
                      Email
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      placeholder="name@email.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="relative">
                    <label
                      htmlFor="res-date"
                      className="block text-cream/60 text-sm uppercase tracking-wider mb-2 text-left"
                    >
                      Date
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      required
                      min={getDefaultDatePlaceholder()}
                      value={form.date}
                      onChange={(e) => update("date", e.target.value)}
                      aria-describedby="res-date-hint"
                      className={`${inputClass} ${form.date ? "pr-10" : ""}`}
                    />
                    <p id="res-date-hint" className="text-cream/30 text-xs mt-1.5 text-left">
                      e.g. {new Date().toLocaleDateString("en-US", { month: "2-digit", day: "2-digit", year: "numeric" })}
                    </p>
                    {form.date && (
                      <button
                        type="button"
                        onClick={() => update("date", "")}
                        className="absolute right-3 top-[42px] w-6 h-6 flex items-center justify-center rounded text-cream/40 hover:text-cream focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold/50 cursor-pointer"
                        aria-label="Clear date"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-cream/60 text-sm uppercase tracking-wider mb-2 text-left"
                    >
                      Preferred Time
                    </label>
                    <select
                      id="res-time"
                      value={form.time}
                      onChange={(e) => update("time", e.target.value)}
                      className={inputClass}
                    >
                      <option value="">Select time</option>
                      {TIME_SLOTS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-cream/60 text-sm uppercase tracking-wider mb-2 text-left"
                    >
                      Guests
                    </label>
                    <select
                      id="res-guests"
                      value={form.guests}
                      onChange={(e) => update("guests", e.target.value)}
                      className={inputClass}
                    >
                      <option value="">Select guests</option>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={String(n)}>
                          {n} {n === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                      <option value="6">6+ Guests</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-requests"
                    className="block text-cream/60 text-sm uppercase tracking-wider mb-2 text-left"
                  >
                    Special Requests
                  </label>
                  <textarea
                    id="res-requests"
                    rows={3}
                    value={form.requests}
                    onChange={(e) => update("requests", e.target.value)}
                    placeholder="Allergies, celebrations, seating preferences..."
                    className={`${inputClass} !h-auto resize-none`}
                  />
                </div>

                {status === "error" && (
                  <p
                    id="form-error"
                    role="alert"
                    className="text-red-400 text-sm text-left"
                  >
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  aria-describedby={
                    status === "error" ? "form-error" : undefined
                  }
                  className="w-full py-4 bg-gold text-dark font-semibold uppercase tracking-wider text-sm rounded-sm hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-dark-lighter transition-colors duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === "submitting"
                    ? "Submitting..."
                    : "Request Reservation"}
                </button>
              </form>
            )}
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={300}>
          <p className="mt-8 text-cream/40 text-sm">
            Or call us directly at{" "}
            <a
              href="tel:+18155550187"
              className="text-gold hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold/50 rounded-sm"
            >
              (815) 555-0187
            </a>
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
