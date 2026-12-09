const mistakes = [
  { title: "Copy-Paste", text: "Using one identical SOP for every university." },
  { title: "CV Repetition", text: "Just listing achievements already in your CV." },
  { title: "Flattery", text: "Over-the-top flattery of the university." },
  { title: "Vague Goals", text: 'Vague goals like "a bright and successful future".' },
  { title: "Word Limit", text: "Ignoring the word limit or the exact prompt." },
  { title: "AI Templates", text: "Submitting AI-generated or template content." },
  { title: "Hidden Gaps", text: "Hiding a study gap instead of explaining it." },
  { title: "Wrong Names", text: "Spelling the university or course name wrong." },
];

function Mistake({ item }) {
  return <li className="min-w-0 border-t border-[#d4dded] py-3 first:border-t-0 sm:py-4"><h3 className="mb-1 text-sm font-bold text-[#1765f5] sm:text-base">{item.title}</h3><p className="text-[13px] leading-[1.4] text-[#17385f] sm:text-[15px]">{item.text}</p></li>;
}

export default function SopMistakes() {
  return (
    <section className="bg-[#f8faff] px-4 py-14 text-[#102d55] sm:px-6 lg:py-18" aria-labelledby="sop-mistakes-title">
      <div className="mx-auto w-full max-w-[1240px] min-w-0">
        <p className="mb-2 text-center text-[11px] font-extrabold uppercase tracking-[1.8px] text-[#1765f5] lg:mb-3">Avoid These</p>
        <div className="mb-6 flex items-center gap-4 lg:mb-10 lg:block">
          <div className="grid h-20 w-20 shrink-0 place-content-center rounded-full bg-[#e1ecff] text-center lg:hidden"><span className="text-4xl leading-none font-extrabold text-[#1765f5]">8</span><span className="text-[10px] font-extrabold uppercase text-[#1047ac]">Red Flags</span></div>
          <h2 id="sop-mistakes-title" className="text-[25px] leading-[1.18] font-extrabold tracking-tight sm:text-[30px] lg:text-center lg:text-[38px]">Common SOP Mistakes We Help You Avoid.</h2>
        </div>
        <ol className="grid min-w-0 grid-cols-2 gap-x-4 lg:hidden">{mistakes.map(item => <li key={item.title} className="min-w-0 border-t border-[#9bbcf5] py-5"><h3 className="mb-2 text-sm font-bold text-[#1765f5]">{item.title}</h3><p className="text-[13px] leading-[1.45] text-[#17385f]">{item.text}</p></li>)}</ol>
        <div className="hidden min-w-0 grid-cols-[minmax(0,1fr)_minmax(220px,.75fr)_minmax(0,1fr)] gap-x-14 lg:grid">
          <ol className="min-w-0 border-t-2 border-[#1765f5] lg:border-t-0">{mistakes.slice(0, 4).map(item => <Mistake key={item.title} item={item} />)}</ol>
          <div className="hidden flex-col items-center justify-center lg:flex"><div className="grid h-[220px] w-[220px] place-content-center rounded-full border-[12px] border-white bg-[#e1ecff] text-center outline-1 outline-offset-3 outline-dashed outline-[#7ca7f8]"><span className="text-[100px] leading-none font-extrabold text-[#1765f5]">8</span><span className="text-xl font-extrabold uppercase text-[#1047ac]">Red Flags</span></div><p className="mt-7 font-serif text-2xl italic text-[#1765f5]">Avoid these!</p></div>
          <ol className="min-w-0 border-t-2 border-[#1765f5] lg:border-t-0">{mistakes.slice(4).map(item => <Mistake key={item.title} item={item} />)}</ol>
        </div>
      </div>
    </section>
  );
}
