"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { normalizeTrialPhone, trialBatches, trialCountries, trialExams } from "@/lib/testPrepTrial";

const fieldClass = "mt-1 block min-h-11 w-full min-w-0 rounded-xl border border-[#DCE5F0] bg-white px-3 py-2 text-base font-normal text-[#102D55] focus-visible:outline-2 focus-visible:outline-[#1765F5] sm:text-sm";
const labelClass = "block min-w-0 text-sm font-semibold text-[#102D55]";

function SelectField({ label, name, options, required }) {
  return (
    <label className={labelClass}>
      {label} {required ? "*" : "(optional)"}
      <select name={name} required={required} defaultValue="" className={fieldClass}>
        <option value="" disabled={required}>Select {name === "exam" ? "an exam or language" : name === "country" ? "a country" : "a batch time"}</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

export default function FinalTrialForm({ exams = trialExams } = {}) {
  const pending = useRef(false);
  const phoneInput = useRef(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const phone = normalizeTrialPhone(data.get("phone"));
    if (!phone) {
      phoneInput.current.setCustomValidity("Enter a 10-digit Indian mobile number or include the international country code.");
      phoneInput.current.reportValidity();
      return;
    }
    pending.current = true;
    setStatus("submitting");
    setError("");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone,
          email: data.get("email"),
          service: "Test Preparation",
          trial: { exam: data.get("exam"), country: data.get("country"), batch: data.get("batch"), consent: data.get("consent") === "on" },
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        setError(result.error || "Could not send your request. Please try again.");
        setStatus("idle");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      setError("Could not send your request. Please try again.");
      setStatus("idle");
    } finally {
      pending.current = false;
    }
  }

  return (
    <section id="book-free-trial" aria-labelledby="book-trial-heading" className="scroll-mt-24 bg-white px-4 py-7 sm:px-6 lg:py-10">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-5 rounded-[22px] bg-gradient-to-br from-[#1765F5] to-[#1047AC] p-4 sm:p-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-8 lg:p-8">
          <div className="min-w-0 text-white">
            <h2 id="book-trial-heading" className="text-[26px] font-extrabold leading-tight tracking-tight lg:text-[36px]">Start with a free 5-day trial</h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed">Pick your exam, tell us how to reach you, and a counsellor will contact you shortly.</p>
          </div>
          <form onSubmit={handleSubmit} aria-label="Book a free five-day trial" className="min-w-0 rounded-2xl bg-white p-3.5 sm:p-5">
            <fieldset disabled={status === "submitting" || status === "success"} className="grid min-w-0 gap-3 sm:grid-cols-2">
              <label className={labelClass}>Full name *<input name="name" autoComplete="name" placeholder="Your full name" required maxLength={120} className={fieldClass} /></label>
              <label className={labelClass}>Mobile (WhatsApp) *<input ref={phoneInput} name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" required maxLength={30} onInput={(event) => event.currentTarget.setCustomValidity("")} className={fieldClass} /></label>
              <label className={labelClass}>Email (optional)<input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} className={fieldClass} /></label>
              <SelectField label="I am preparing for" name="exam" options={exams} required />
              <SelectField label="Target country" name="country" options={trialCountries} />
              <SelectField label="Preferred batch time" name="batch" options={trialBatches} />
              <div className="flex items-start gap-2 text-xs leading-relaxed text-[#40516A] sm:col-span-2">
                <input id="trial-contact-consent" name="consent" type="checkbox" required className="mt-0.5 size-4 shrink-0 accent-[#1765F5]" />
                <div>
                  <label htmlFor="trial-contact-consent">I agree to be contacted by Academic Yatra and University Yatra by call, WhatsApp and email.</label>{" "}
                  <Link href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#1047AC] underline">Privacy Policy</Link>
                </div>
              </div>
              {status !== "success" && (
                <button type="submit" className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#1765F5] px-3 text-sm font-bold text-white hover:bg-[#1047AC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1047AC] disabled:opacity-60 sm:col-span-2">
                  {status === "submitting" ? "Sending your request…" : "Book Free 5-Day Trial"} <ArrowRight size={16} aria-hidden="true" />
                </button>
              )}
            </fieldset>
            {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
            {status === "success" && <p role="status" className="mt-3 rounded-lg bg-emerald-50 p-3 text-sm font-semibold text-emerald-900">Your free 5-day trial request is in. A counsellor from Academic Yatra will contact you shortly.</p>}
          </form>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-[#526477]">
          Academic Yatra provides coaching and preparation and is not the official conducting body for any exam listed. IELTS, PTE, TOEFL, GRE, GMAT, SAT, CELPIP, Duolingo English Test and dMAT are the trademarks of their respective owners. Exam fees, dates and rules are set by the official bodies and may change.
        </p>
      </div>
    </section>
  );
}
