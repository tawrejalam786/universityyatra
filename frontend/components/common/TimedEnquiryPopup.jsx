"use client";

import { useCallback, useEffect, useState } from "react";
import EnquiryPopup from "./EnquiryPopup";

export default function TimedEnquiryPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const closePopup = useCallback(() => setIsOpen(false), []);

  const submitEnquiry = async (data) => {
    const response = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Could not submit enquiry.");
  };

  useEffect(() => {
    const timer = window.setTimeout(() => setIsOpen(true), 9000);
    return () => window.clearTimeout(timer);
  }, []);

  return <EnquiryPopup isOpen={isOpen} onClose={closePopup} onSubmit={submitEnquiry} />;
}

// Manual usage: <EnquiryPopup isOpen={isOpen} onClose={() => setIsOpen(false)} />
