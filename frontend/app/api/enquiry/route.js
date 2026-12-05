import { NextResponse } from "next/server";
import { GOOGLE_FORM_SERVICES } from "@/lib/googleFormServices";
import { normalizeTrialPhone, trialBatches, trialCountries, trialExams } from "@/lib/testPrepTrial";

export async function POST(request) {
  const url = process.env.GOOGLE_FORM_URL || process.env.NEXT_PUBLIC_GOOGLE_FORM_URL;
  if (!url) return NextResponse.json({ error: "Enquiry service is unavailable." }, { status: 503 });
  if (Number(request.headers.get("content-length")) > 16_384) {
    return NextResponse.json({ error: "Enquiry is too large." }, { status: 413 });
  }
  let data;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid enquiry data." }, { status: 400 });
  }
  const { name, phone, email, service, message = "", trial } = data && typeof data === "object" ? data : {};
  const isTrial = service === "Test Preparation" && trial != null;
  const normalizedPhone = isTrial ? normalizeTrialPhone(phone) : phone;
  if (typeof name !== "string" || !name.trim() || name.length > 120 ||
      (isTrial ? !normalizedPhone : typeof phone !== "string" || !/^[6-9]\d{9}$/.test(phone)) ||
      typeof email !== "string" || email.length > 254 || (!(isTrial && email === "") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) ||
      typeof service !== "string" || !GOOGLE_FORM_SERVICES.includes(service) ||
      typeof message !== "string" || message.length > 4000) {
    return NextResponse.json({ error: "Please check the required fields." }, { status: 400 });
  }
  if (isTrial && (!trialExams.includes(trial.exam) || trial.consent !== true ||
      (trial.country !== "" && !trialCountries.includes(trial.country)) ||
      (trial.batch !== "" && !trialBatches.includes(trial.batch)))) {
    return NextResponse.json({ error: "Please check the trial fields and consent." }, { status: 400 });
  }
  const enquiryMessage = isTrial ? [
    "Free 5-Day Trial",
    "Source brand: university_yatra",
    "Delivery brand: academic_yatra",
    `Exam: ${trial.exam}`,
    trial.country && `Target country: ${trial.country}`,
    trial.batch && `Preferred batch: ${trial.batch}`,
    "Contact consent: Yes",
  ].filter(Boolean).join("\n") : message.trim();
  const fields = new URLSearchParams({
    [process.env.NEXT_PUBLIC_FORM_FIELD_NAME || "entry.1"]: name.trim(),
    [process.env.NEXT_PUBLIC_FORM_FIELD_PHONE || "entry.3"]: normalizedPhone.trim(),
    [process.env.NEXT_PUBLIC_FORM_FIELD_EMAIL || "entry.2"]: email.trim(),
    [process.env.NEXT_PUBLIC_FORM_FIELD_SUBJECT || "entry.4"]: service.trim(),
    [process.env.NEXT_PUBLIC_FORM_FIELD_MESSAGE || "entry.5"]: enquiryMessage,
  });
  try {
    const response = await fetch(url, { method: "POST", body: fields, redirect: "follow", cache: "no-store", signal: AbortSignal.timeout(10_000) });
    if (!response.ok) throw new Error("Upstream submission failed");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Could not send your enquiry. Please try again." }, { status: 502 });
  }
}
