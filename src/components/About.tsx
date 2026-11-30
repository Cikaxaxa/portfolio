import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { about } from "@/data";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="01 · About"
          title="Full stack, from pixel to database"
          description="Who I am, how I work, and what I bring to a team."
        />

        <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
          <Reveal className="space-y-5 leading-relaxed text-slate-600 dark:text-slate-400 lg:col-span-3">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal delay={150} className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/60 sm:p-7">
              <h3 className="text-sm font-semibold tracking-widest text-slate-400 uppercase dark:text-slate-500">
                Quick facts
              </h3>
              <ul className="mt-6 space-y-5">
                {about.facts.map((fact) => (
                  <li key={fact.label} className="flex items-start gap-3.5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                      <fact.icon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-xs font-medium tracking-wide text-slate-400 uppercase dark:text-slate-500">
                        {fact.label}
                      </span>
                      <span className="mt-0.5 block text-sm font-medium">{fact.value}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
