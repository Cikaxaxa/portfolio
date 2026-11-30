import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { education } from "@/data";
import { GraduationCap } from "@/components/Icons";

export default function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-24 border-y border-slate-200/70 bg-slate-100/60 py-20 sm:py-28 dark:border-slate-800/70 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="05 · Education" title="Academic background" />

        <div className="grid gap-6 md:grid-cols-2">
          {education.map((item, index) => (
            <Reveal key={item.degree} delay={index * 100} className="h-full">
              <div className="flex h-full gap-5 rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-white shadow-md shadow-indigo-500/20">
                  <GraduationCap className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-500">
                    {item.period}
                  </p>
                  <h3 className="mt-1 font-semibold leading-snug">{item.degree}</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{item.school}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
