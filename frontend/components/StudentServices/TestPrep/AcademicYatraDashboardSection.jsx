"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Activity, ArrowRight, BookOpen, ChartColumn, LayoutDashboard, Play, PlayCircle, Video } from "lucide-react";

const features = [
  { title: "Learn", description: "Lessons, materials and recordings in one place.", Icon: BookOpen, color: "bg-[#DCE8FC]", ink: "text-[#2358A0]" },
  { title: "Track", description: "See your attendance and progress.", Icon: Activity, color: "bg-[#D9EDDF]", ink: "text-[#32734D]" },
  { title: "Performance", description: "See your mock test scores and where to improve.", Icon: ChartColumn, color: "bg-[#F5E6CD]", ink: "text-[#98671F]" },
  { title: "Live classes", description: "Join and revisit your classes.", Icon: Video, color: "bg-[#E6DFF7]", ink: "text-[#7051A6]" },
];

let apiRequest;

function loadYouTube() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiRequest) return apiRequest;

  apiRequest = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const previous = window.onYouTubeIframeAPIReady;
    const timeout = window.setTimeout(fail, 12000);

    function cleanup() {
      window.clearTimeout(timeout);
      if (window.onYouTubeIframeAPIReady === ready) window.onYouTubeIframeAPIReady = previous;
    }

    function fail() {
      cleanup();
      script.remove();
      reject(new Error("YouTube API unavailable"));
    }

    function ready() {
      cleanup();
      resolve(window.YT);
      previous?.();
    }

    window.onYouTubeIframeAPIReady = ready;
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = fail;
    document.head.append(script);
  }).catch((error) => {
    apiRequest = undefined;
    throw error;
  });

  return apiRequest;
}

function track(event, examSlug) {
  window.dataLayer?.push({ event, location: "dashboard_section", ...(examSlug && { exam: examSlug }) });
}

function WalkthroughPlayer({ videoId, examSlug, milestones, onFailure }) {
  const container = useRef(null);

  useEffect(() => {
    const host = container.current;
    let active = true;
    let player;
    let progressTimer;
    const readyTimeout = window.setTimeout(fail, 20000);

    function fail() {
      if (active) onFailure();
    }

    function report(event) {
      if (!active || milestones.current.has(event)) return;
      milestones.current.add(event);
      track(event, examSlug);
    }

    loadYouTube().then((YT) => {
      if (!active) return;
      const frame = document.createElement("iframe");
      const params = new URLSearchParams({
        enablejsapi: "1", origin: window.location.origin, autoplay: "1",
        controls: "1", playsinline: "1", cc_load_policy: "1", fs: "1",
      });
      frame.src = `https://www.youtube-nocookie.com/embed/${videoId}?${params}`;
      frame.title = "Academic Yatra dashboard walkthrough";
      frame.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
      frame.allowFullscreen = true;
      frame.className = "absolute inset-0 size-full border-0";
      host.append(frame);

      player = new YT.Player(frame, {
        events: {
          onReady: () => window.clearTimeout(readyTimeout),
          onError: fail,
          onStateChange: ({ data, target }) => {
            if (!active) return;
            window.clearInterval(progressTimer);
            if (data === YT.PlayerState.PLAYING) {
              report("dashboard_video_play");
              if (!milestones.current.has("dashboard_video_50")) {
                progressTimer = window.setInterval(() => {
                  const duration = target.getDuration();
                  if (duration > 0 && target.getCurrentTime() >= duration / 2) {
                    report("dashboard_video_50");
                    window.clearInterval(progressTimer);
                  }
                }, 500);
              }
            }
            if (data === YT.PlayerState.ENDED) report("dashboard_video_complete");
          },
        },
      });
    }).catch(fail);

    return () => {
      active = false;
      window.clearTimeout(readyTimeout);
      window.clearInterval(progressTimer);
      player?.destroy();
      host.replaceChildren();
    };
  }, [videoId, examSlug, milestones, onFailure]);

  return <div ref={container} className="absolute inset-0" />;
}

export default function AcademicYatraDashboardSection({
  variant = "hub",
  heading,
  videoId = process.env.NEXT_PUBLIC_ACADEMIC_YATRA_DASHBOARD_YOUTUBE_ID,
  posterSrc,
  dashboardUrl,
  onTrialClick,
  examSlug,
}) {
  const headingId = useId();
  const reducedMotion = useReducedMotion();
  const milestones = useRef(new Set());
  const [status, setStatus] = useState("preview");
  const setFailed = useCallback(() => setStatus("error"), []);
  const hasVideo = /^[\w-]{11}$/.test(videoId ?? "");
  const title = heading ?? (variant === "exam"
    ? "Prepare with your own dashboard"
    : "Everything you need to prepare, in one dashboard");
  const reveal = reducedMotion ? undefined : { opacity: [0.85, 1], y: [10, 0] };

  function handleTrialClick(event) {
    track("cta_click_trial", examSlug);
    onTrialClick?.(event);
  }

  return (
    <section aria-labelledby={headingId} className="bg-[#06162F] px-4 py-7 text-white sm:px-6 lg:py-[clamp(1.5rem,5dvh,3rem)]">
      <div className="mx-auto max-w-7xl">
        <motion.header initial={false} whileInView={reveal} viewport={{ once: true }} className="lg:text-center">
          <p className="text-[11px] font-extrabold tracking-[0.12em] text-[#92B9F8]">ACADEMIC YATRA DASHBOARD</p>
          <h2 id={headingId} className="mt-2 text-[26px] font-extrabold leading-tight lg:text-[36px]">{title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#B8C9DF] lg:text-base">Learn, track your progress, check your performance and join live classes from one place.</p>
        </motion.header>

        <div className="mt-5 grid gap-5 lg:mt-7 lg:grid-cols-[minmax(0,56fr)_minmax(0,44fr)] lg:gap-7">
          <motion.div initial={false} whileInView={reveal} viewport={{ once: true }} className="flex min-w-0 flex-col">
            <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-[#2E4668] bg-[#142B4D] lg:rounded-2xl">
              <div className="relative aspect-video lg:aspect-auto lg:min-h-[clamp(12.5rem,min(31vw,calc(100dvh_-_23rem)),30rem)] lg:flex-1">
                {posterSrc && !hasVideo ? (
                  <Image src={posterSrc} alt="Illustrative student dashboard showing live classes, progress and recent activity" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-contain" />
                ) : status === "playing" && hasVideo ? (
                  <WalkthroughPlayer videoId={videoId} examSlug={examSlug} milestones={milestones} onFailure={setFailed} />
                ) : (
                  <>
                    {posterSrc && <Image src={posterSrc} alt="Academic Yatra dashboard preview" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />}
                    <div className={`absolute inset-0 flex flex-col items-center justify-center gap-3 px-4 text-center ${posterSrc ? "bg-[#06162F]/50" : ""}`}>
                      {hasVideo ? (
                        <>
                          {status === "error" && <p role="status" className="text-sm text-white">Couldn’t load the walkthrough.</p>}
                          <button type="button" aria-label={status === "error" ? "Retry dashboard walkthrough" : "Play dashboard walkthrough"} onClick={() => setStatus("playing")} className="grid size-14 place-items-center rounded-full bg-white text-[#1765F5] ring-8 ring-white/15 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-white motion-safe:transition-transform motion-safe:hover:scale-105">
                            <Play size={23} fill="currentColor" aria-hidden="true" />
                          </button>
                          {status === "error" && <span className="text-xs">Try again</span>}
                        </>
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-[#B8C9DF]">
                          <LayoutDashboard size={30} aria-hidden="true" />
                          <p className="text-sm font-semibold">Dashboard walkthrough coming soon</p>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
              <p className="flex items-center gap-2 border-t border-[#2E4668] px-4 py-2.5 text-sm font-semibold text-[#B8C9DF]">
                {posterSrc && !hasVideo ? (
                  <><LayoutDashboard size={17} aria-hidden="true" /> Illustrative dashboard preview</>
                ) : (
                  <><PlayCircle size={17} aria-hidden="true" /> Watch dashboard walkthrough</>
                )}
              </p>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#A9BED8]">The dashboard belongs to Academic Yatra, a Future Yatra brand from the same family as University Yatra. We keep it separate on purpose, so nothing distracts you while you prepare.</p>
          </motion.div>

          <div className="flex min-w-0 flex-col">
            <div className="grid flex-1 grid-cols-2 gap-3 lg:auto-rows-fr lg:gap-4">
              {features.map(({ Icon, title, description, color, ink }, index) => (
                <motion.article key={title} initial={false} whileInView={reveal} viewport={{ once: true }} transition={{ delay: index * 0.06 }} whileHover={reducedMotion ? undefined : { y: -2 }} className={`min-w-0 rounded-xl p-3 lg:rounded-2xl lg:p-4 ${color}`}>
                  <Icon size={24} className={ink} aria-hidden="true" />
                  <h3 className="mt-2 break-words text-base font-extrabold text-[#102D55] lg:text-lg">{title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#40516A] lg:text-sm">{description}</p>
                </motion.article>
              ))}
            </div>
            <div className="mt-4">
              {onTrialClick ? (
                <button type="button" onClick={handleTrialClick} className={trialClass}>Book Free 5-Day Trial <TrialArrow /></button>
              ) : (
                <Link href={variant === "hub" ? "#book-free-trial" : "/contact-us?service=test-prep"} onClick={handleTrialClick} className={trialClass}>Book Free 5-Day Trial <TrialArrow /></Link>
              )}
            </div>
            {dashboardUrl && <a href={dashboardUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-[#B8C9DF] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">Already a student? Open your dashboard.</a>}
          </div>
        </div>
      </div>
    </section>
  );

}

const trialClass = "group flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1765F5] px-4 py-2 text-center text-sm font-bold text-white transition-colors hover:bg-[#1047AC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function TrialArrow() {
  return <ArrowRight size={17} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-[3px]" />;
}
