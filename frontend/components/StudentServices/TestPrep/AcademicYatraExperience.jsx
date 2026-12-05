"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays, ChartColumn, CirclePlay, LayoutDashboard, MessagesSquare, Mic, MonitorUp, PhoneOff, Video } from "lucide-react";

const features = [
  { id: "live", title: "Live classes", description: "Small-group, trainer-led live sessions with real exam questions and instant doubt solving.", Icon: Video, colors: "bg-[#DCE8FC] text-[#1765F5]", layout: "col-span-2 grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:grid-cols-2" },
  { id: "mock", title: "Exam-pattern mock tests", description: "Full-length mocks that follow the real exam format, with section-wise analysis.", Icon: ChartColumn, colors: "bg-[#E4EFDF] text-[#32734D]", layout: "lg:[&>figure]:order-first" },
  { id: "plan", title: "Personal study plan", description: "A diagnostic first, then a week-by-week plan built around your target score.", Icon: CalendarDays, colors: "bg-[#F4E8D4] text-[#98671F]", layout: "lg:[&>figure]:order-first" },
  { id: "feedback", title: "Speaking and writing feedback", description: "Your essays and speaking practice get reviewed, with corrections you can act on.", Icon: MessagesSquare, colors: "bg-[#E7E0F7] text-[#7051A6]", layout: "col-span-2 grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:grid-cols-2" },
  { id: "dashboard", title: "Your own dashboard", description: "Live classes, recordings, mock tests, progress and performance in one Academic Yatra dashboard.", Icon: LayoutDashboard, colors: "bg-[#E5EDF8] text-[#1765F5]", layout: "lg:col-span-2 lg:grid-cols-2" },
  { id: "recordings", title: "Recordings", description: "Missed a class? Watch the recording and catch up.", Icon: CirclePlay, colors: "bg-[#F3E0DC] text-[#A85A4F]", layout: "" },
];

function Preview({ id }) {
  switch (id) {
    case "live":
      return (
        <div className="overflow-hidden rounded-md bg-[#102D55] text-white">
          <div className="relative h-14 sm:h-[74px]">
            <Image src="/images/text-prepration.jpg" alt="" fill sizes="(min-width: 1024px) 330px, 35vw" className="object-cover motion-safe:transition-transform motion-safe:group-hover:scale-[1.04]" />
          </div>
          <div className="flex justify-evenly gap-1 px-1 py-1.5">
            <Mic size={11} /><Video size={11} /><MonitorUp size={11} /><PhoneOff size={11} className="text-rose-300" />
          </div>
        </div>
      );
    case "mock":
      return (
        <div className="space-y-1.5">
          {["Reading", "Listening", "Speaking"].map((label, index) => (
            <div key={label} className="grid grid-cols-[2.75rem_1fr] items-center gap-1">
              <span>{label}</span>
              <div className="h-1.5 rounded-full bg-[#E4EFDF]"><span className={`block h-full rounded-full bg-[#58916C] ${["w-3/4", "w-2/3", "w-1/2"][index]}`} /></div>
            </div>
          ))}
        </div>
      );
    case "plan":
      return (
        <div className="space-y-1.5">
          {["Diagnostic", "Week 1 · Review", "Week 2 · Practice"].map((task) => (
            <p key={task} className="flex items-center gap-1.5 rounded bg-[#FAF4E9] px-1.5 py-0.5"><CalendarDays size={10} className="shrink-0 text-[#98671F]" />{task}</p>
          ))}
        </div>
      );
    case "feedback":
      return (
        <div className="space-y-1.5">
          <p className="font-bold">Writing review</p>
          <div className="h-1 rounded bg-slate-200" />
          <div className="h-1 w-4/5 rounded bg-[#C8B7E9]" />
          <div className="h-1 w-2/3 rounded bg-slate-200" />
          <p className="rounded bg-[#F2ECFC] px-1.5 py-1 text-[#594080]">Add a specific example.</p>
        </div>
      );
    case "dashboard":
      return (
        <div className="grid grid-cols-[auto_1fr] gap-2">
          <div className="space-y-1 rounded bg-[#E5EDF8] p-1.5">
            <p>Lessons</p><p>Mocks</p><p>Progress</p>
          </div>
          <div className="flex min-w-0 items-end gap-1 rounded bg-[#F7F9FC] p-1.5">
            {["h-2", "h-4", "h-3", "h-6"].map((height) => <span key={height} className={`flex-1 rounded-t bg-[#8BB3F8] ${height}`} />)}
          </div>
        </div>
      );
    case "recordings":
      return (
        <div className="space-y-1.5">
          <div className="grid h-8 place-items-center rounded-md bg-[#F3E0DC] text-[#A85A4F]"><CirclePlay size={16} /></div>
          <p className="font-semibold">Class recording</p>
          <div className="h-1 rounded-full bg-[#F3E0DC]"><span className="block h-full w-1/3 rounded-full bg-[#A85A4F]" /></div>
        </div>
      );
  }
}

export default function AcademicYatraExperience() {
  const reducedMotion = useReducedMotion();
  const reveal = reducedMotion ? undefined : { opacity: [0.8, 1], y: [8, 0] };

  return (
    <section aria-labelledby="academic-yatra-experience-heading" className="bg-[#F7F9FC] px-4 py-6 sm:px-6 lg:py-10">
      <div className="mx-auto max-w-7xl">
        <motion.header initial={false} whileInView={reveal} viewport={{ once: true }} className="lg:text-center">
          <p className="text-[11px] font-extrabold tracking-[0.12em] text-[#1765F5]">THE ACADEMIC YATRA EXPERIENCE</p>
          <h2 id="academic-yatra-experience-heading" className="mt-1.5 text-[25px] font-extrabold leading-tight tracking-tight text-[#102D55] lg:text-[34px]">What you get when you prepare with Academic Yatra</h2>
        </motion.header>

        <div className="mt-4 grid grid-cols-2 gap-2.5 lg:mt-6 lg:grid-cols-3 lg:gap-4">
          {features.map(({ id, title, description, Icon, colors, layout }, index) => (
            <motion.article
              key={id}
              initial={false}
              whileInView={reveal}
              whileHover={reducedMotion ? undefined : { y: -2 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: (index % 2) * 0.07 }}
              className={`group grid min-w-0 content-center items-center gap-2.5 rounded-xl p-3 lg:gap-4 lg:rounded-2xl lg:p-4 ${colors} ${layout}`}
            >
              <div className="min-w-0">
                <Icon size={22} aria-hidden="true" />
                <h3 className="mt-1.5 text-[15px] font-extrabold leading-tight text-[#102D55] sm:text-lg lg:text-xl">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#40516A] lg:text-sm">{description}</p>
              </div>
              <figure className="min-w-0 rounded-lg bg-white p-1.5 text-[9px] leading-tight text-[#40516A] sm:p-2.5 sm:text-[10px]">
                <div aria-hidden="true"><Preview id={id} /></div>
                <figcaption className="mt-1.5 text-center">Illustrative preview</figcaption>
              </figure>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
