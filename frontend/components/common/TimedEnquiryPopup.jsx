"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import EnquiryPopup from "./EnquiryPopup";
import { OPEN_ENQUIRY_POPUP_EVENT } from "@/lib/enquiryPopupEvent";

export default function TimedEnquiryPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [openCount, setOpenCount] = useState(0);
  const timerRef = useRef(null);

  const openPopup = useCallback(() => {
    window.clearTimeout(timerRef.current);
    timerRef.current = null;
    setOpenCount((count) => count + 1);
    setIsOpen(true);
  }, []);

  const closePopup = useCallback(() => {
    window.clearTimeout(timerRef.current);
    timerRef.current = null;
    setIsOpen(false);
  }, []);

  const submitEnquiry = async (data) => {
    const response = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Could not submit enquiry.");
  };

  useEffect(() => {
    timerRef.current = window.setTimeout(openPopup, 9000);
    window.addEventListener(OPEN_ENQUIRY_POPUP_EVENT, openPopup);
    return () => {
      window.clearTimeout(timerRef.current);
      window.removeEventListener(OPEN_ENQUIRY_POPUP_EVENT, openPopup);
    };
  }, [openPopup]);

  return <EnquiryPopup key={openCount} isOpen={isOpen} onClose={closePopup} onSubmit={submitEnquiry} />;
}
