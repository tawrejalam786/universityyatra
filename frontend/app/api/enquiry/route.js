import { NextResponse } from "next/server";
import { GOOGLE_FORM_SERVICES } from "@/lib/googleFormServices";

export async function POST(request) {
  const url = process.env.GOOGLE_FORM_URL || process.env.NEXT_PUBLIC_GOOGLE_FORM_URL;
  if (!url) return NextResponse.json({ error: "Enquiry service is unavailable." }, { status: 503 });
  const { name, phone, email, service, message } = await request.json();
  if (!name?.trim() || !/^[6-9]\d{9}$/.test(phone || "") || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "") || !GOOGLE_FORM_SERVICES.includes(service)) {
    return NextResponse.json({ error: "Please check the required fields." }, { status: 400 });
  }
  const fields = new URLSearchParams({
    [process.env.NEXT_PUBLIC_FORM_FIELD_NAME || "entry.1"]: name.trim(),
    [process.env.NEXT_PUBLIC_FORM_FIELD_PHONE || "entry.3"]: phone.trim(),
    [process.env.NEXT_PUBLIC_FORM_FIELD_EMAIL || "entry.2"]: email.trim(),
    [process.env.NEXT_PUBLIC_FORM_FIELD_SUBJECT || "entry.4"]: service.trim(),
    [process.env.NEXT_PUBLIC_FORM_FIELD_MESSAGE || "entry.5"]: (message || "").trim(),
  });
  try {
    const response = await fetch(url, { method: "POST", body: fields, redirect: "follow", cache: "no-store" });
    if (!response.ok) throw new Error("Upstream submission failed");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Could not send your enquiry. Please try again." }, { status: 502 });
  }
}
