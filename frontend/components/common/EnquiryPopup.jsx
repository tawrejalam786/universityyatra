"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ImageIcon, Loader2, X } from "lucide-react";
import { GOOGLE_FORM_SERVICES } from "@/lib/googleFormServices";

const EMPTY_FORM = { name: "", phone: "", email: "", service: "", message: "" };

function validate(values) {
  const errors = {};
  const phone = values.phone.trim();

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!/^[6-9]\d{9}$/.test(phone)) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!GOOGLE_FORM_SERVICES.includes(values.service)) {
    errors.service = "Please select a service.";
  }

  return errors;
}

const fieldClass = (hasError) =>
  `w-full border bg-white text-[16px] text-[#102440] outline-none transition placeholder:text-slate-500 focus:border-[#1765F5] focus:ring-2 focus:ring-[#1765F5]/30 md:text-[14px] ${
    hasError ? "border-red-600" : "border-white"
  }`;

function Field({ id, label, error, children }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-0.5 block pl-1 text-[12px] font-bold text-[#102440]">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 pl-1.5 text-[12px] font-semibold text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * onSubmit(data) must return a Promise.
 * Resolve = success message, throw = error message.
 */
export default function EnquiryPopup({
  isOpen,
  onClose,
  onSubmit,
  desktopImage = "/images/pop-img.webp",
  mobileImage = "/images/counselling.webp",
}) {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [imageFailed, setImageFailed] = useState(false);

  const dialogRef = useRef(null);
  const sendingRef = useRef(false);
  const reduceMotion = useReducedMotion();

  /* Scroll lock, Escape key, focus trap and focus return */
  useEffect(() => {
    if (!isOpen) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = requestAnimationFrame(() => dialogRef.current?.focus());

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const items = dialogRef.current.querySelectorAll(
        "button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])"
      );
      if (!items.length) return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const outside = !dialogRef.current.contains(active) || active === dialogRef.current;

      if (event.shiftKey && (active === first || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !dialogRef.current.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) {
        previousFocus.focus?.();
      } else {
        document.querySelector('[aria-controls="mobile-menu"]')?.focus?.();
      }
    };
  }, [isOpen, onClose]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValue = name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value;
    setValues((current) => ({ ...current, [name]: nextValue }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (status === "error") setStatus("idle");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sendingRef.current) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      event.target.elements[firstInvalid]?.focus();
      return;
    }

    sendingRef.current = true;
    setStatus("loading");

    try {
      if (!onSubmit) throw new Error("EnquiryPopup: onSubmit prop is missing.");

      await onSubmit({
        name: values.name.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        service: values.service,
        message: values.message.trim(),
      });

      setValues(EMPTY_FORM);
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
    } finally {
      sendingRef.current = false;
    }
  };

  const inputProps = (name) => ({
    id: `enquiry-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `enquiry-${name}-error` : undefined,
  });

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#06162F]/70 p-2.5 backdrop-blur-sm sm:p-3"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose?.();
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-title"
            tabIndex={-1}
            initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            className="relative w-full max-w-[380px] overflow-hidden rounded-[22px] bg-[#E8F0FE] shadow-[0_30px_70px_rgba(6,22,47,0.4)] outline-none md:max-w-[640px] md:rounded-[24px] 2xl:max-w-[700px]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close popup"
              className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0C337B] shadow-md transition hover:bg-[#A2C1FB] focus-visible:ring-2 focus-visible:ring-[#1765F5] md:right-3 md:top-3"
            >
              <X size={18} aria-hidden="true" />
            </button>

            <div className="flex max-h-[calc(100vh-20px)] flex-col overflow-y-auto overscroll-contain supports-[height:100dvh]:max-h-[calc(100dvh-20px)] md:max-h-[88vh] md:flex-row">
              {/* IMAGE */}

              <div className="relative shrink-0 p-2.5 pb-0 md:w-[230px] md:p-3 md:pr-0 2xl:w-[250px]">
                <div className="relative h-[185px] w-full overflow-hidden rounded-[16px] bg-[#1765F5] [@media(max-height:700px)]:h-[145px] md:h-full md:min-h-[430px] md:rounded-[18px]">
                  {imageFailed ? (
                    <div className="flex h-full flex-col items-center justify-center gap-2 text-white">
                      <ImageIcon size={36} aria-hidden="true" />
                      <span className="text-[13px] font-bold">Your image here</span>
                    </div>
                  ) : (
                    <picture>
                      <source media="(min-width: 768px)" srcSet={desktopImage} />
                      <img
                        src={mobileImage}
                        alt=""
                        onError={() => setImageFailed(true)}
                        className="absolute inset-0 h-full w-full object-cover object-[center_46%] md:object-[52%_58%]"
                      />
                    </picture>
                  )}
                </div>
              </div>

              {/* FORM */}

              <div className="flex min-w-0 flex-1 flex-col px-3.5 pb-3.5 pt-2 md:px-4 md:py-3.5 2xl:px-5 2xl:py-4">
                <div className="w-full">
                  <h2
                    id="enquiry-title"
                    className="text-[19px] font-extrabold leading-tight tracking-[-0.02em] text-[#0C337B] md:pr-9 md:text-[22px] 2xl:text-[23px]"
                  >
                    Get Free Counselling
                  </h2>
                  <p className="mt-0.5 hidden text-[12px] text-slate-700 md:block md:text-[12.5px]">
                    Share your details and ask us your question.
                  </p>

                  {status === "success" ? (
                    <div role="status" className="mt-5 rounded-[20px] bg-white px-6 py-10 text-center">
                      <CheckCircle2 size={46} className="mx-auto text-[#1765F5]" aria-hidden="true" />
                      <p className="mt-3 text-[18px] font-extrabold text-[#0C337B]">Thank you!</p>
                      <p className="mt-1 text-[13.5px] text-slate-700">Your enquiry has been submitted.</p>
                      <button
                        type="button"
                        onClick={onClose}
                        className="mt-5 h-11 rounded-full bg-[#0C337B] px-8 text-[14px] font-bold text-white"
                      >
                        Close
                      </button>
                    </div>
                  ) : (
                    <form noValidate onSubmit={handleSubmit} className="mt-1.5 space-y-1 md:mt-2 md:space-y-1.5">
                      <div className="grid grid-cols-2 items-start gap-2 md:gap-2.5">
                        <Field id="enquiry-name" label="Full Name" error={errors.name}>
                          <input
                            {...inputProps("name")}
                            type="text"
                            autoComplete="name"
                            placeholder="Your name"
                            required
                            className={`${fieldClass(errors.name)} h-10 rounded-full px-3 md:px-3.5`}
                          />
                        </Field>

                        <Field id="enquiry-phone" label="Phone" error={errors.phone}>
                          <input
                            {...inputProps("phone")}
                            type="tel"
                            inputMode="numeric"
                            maxLength={10}
                            autoComplete="tel"
                            placeholder="Phone number"
                            required
                            className={`${fieldClass(errors.phone)} h-10 rounded-full px-3 md:px-3.5`}
                          />
                        </Field>
                      </div>

                      <Field id="enquiry-email" label="Email" error={errors.email}>
                        <input
                          {...inputProps("email")}
                          type="email"
                          autoComplete="email"
                          placeholder="Enter your email address"
                          required
                          className={`${fieldClass(errors.email)} h-10 rounded-full px-3.5`}
                        />
                      </Field>

                      <Field id="enquiry-service" label="Service" error={errors.service}>
                        <select
                          {...inputProps("service")}
                          required
                          className={`${fieldClass(errors.service)} h-10 rounded-full px-3.5`}
                        >
                          <option value="">Select a service</option>
                          {GOOGLE_FORM_SERVICES.map((service) => <option key={service} value={service}>{service}</option>)}
                        </select>
                      </Field>

                      <Field id="enquiry-message" label="Message">
                        <textarea
                          {...inputProps("message")}
                          placeholder="Write your question here"
                          maxLength={1000}
                          className={`${fieldClass(false)} block h-[54px] resize-none rounded-[16px] px-3.5 py-2 md:h-[60px]`}
                        />
                      </Field>

                      {status === "error" && (
                        <p role="alert" className="text-center text-[12.5px] font-semibold text-red-700">
                          Something went wrong. Please try again.
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="!mt-3 mb-1 flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#0C337B] px-4 text-[14px] font-extrabold text-white transition hover:bg-[#1047AC] focus-visible:ring-2 focus-visible:ring-[#1765F5] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 md:!mt-3.5 md:mb-1.5 md:h-11 md:px-8"
                      >
                        {status === "loading" && (
                          <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                        )}
                        {status === "loading" ? "Submitting..." : "Submit Enquiry"}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
