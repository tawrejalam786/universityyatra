"use client";

import { useEffect, useState } from "react";

export default function useMobileGuideAutoplay(activeIndex, setActiveIndex, count, reduceMotion) {
  const [paused, setPaused] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);

  useEffect(() => {
    if (reduceMotion || paused || focusWithin) return;

    const mobile = window.matchMedia("(max-width: 639px)");
    let timer;
    const scheduleSlide = () => {
      window.clearTimeout(timer);
      if (mobile.matches && !document.hidden) {
        timer = window.setTimeout(() => {
          setActiveIndex((index) => (index + 1) % count);
        }, 5000);
      }
    };

    scheduleSlide();
    mobile.addEventListener("change", scheduleSlide);
    document.addEventListener("visibilitychange", scheduleSlide);
    return () => {
      window.clearTimeout(timer);
      mobile.removeEventListener("change", scheduleSlide);
      document.removeEventListener("visibilitychange", scheduleSlide);
    };
  }, [activeIndex, reduceMotion, paused, focusWithin, count, setActiveIndex]);


  return {
    paused,
    togglePlayback: () => setPaused((value) => !value),
    focusHandlers: {
      onFocusCapture: (event) => setFocusWithin(event.target.matches(":focus-visible")),
      onBlurCapture: (event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false);
      },
    },
  };
}
