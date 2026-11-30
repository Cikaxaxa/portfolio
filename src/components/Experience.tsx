import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/data";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="02 · Experience"
          title="Where I've worked"
          description="Four years of building, shipping and maintaining real products — from government systems to consumer apps."
        />

        <ol className="relative ml-2 space-y-12 border-l border-slate-300 pl-8 dark:border-slate-700 sm:space-y-16">
          {experience.map((job, index) => (
            <li key={job.company} className="relative">
              <span className="absolute -left-[39px] top-1.5">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-40" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 ring-4 ring-slate-50 dark:ring-slate-950" />
                </span>
              </span>

              <Reveal delay={index * 100}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-semibold sm:text-xl">
                    {job.role}{" "}
                    <span className="font-normal text-slate-400 dark:text-slate-500">·</span>{" "}
                    <span className="bg-gradient-to-r from-indigo-500 to-cyan-400 bg-clip-text font-bold text-transparent">
                      {job.company}
                    </span>
                  </h3>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-500">
                    {job.period}
                  </p>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
