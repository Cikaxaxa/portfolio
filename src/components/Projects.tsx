import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { personal, projects } from "@/data";
import { Download } from "@/components/Icons";

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 border-y border-slate-200/70 bg-slate-100/60 py-20 sm:py-28 dark:border-slate-800/70 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="03 · Projects"
          title="Things I've built"
          description="A selection of production apps I worked on — from national healthcare and government mapping systems to inventory platforms."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={(index % 3) * 100} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/60 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-indigo-500/40">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold leading-snug">{project.name}</h3>
                  {project.featured ? (
                    <span className="shrink-0 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                      Featured
                    </span>
                  ) : null}
                </div>

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-full bg-slate-900/5 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300"
                    >
                      {platform}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-200 bg-slate-100/80 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:border-slate-700/60 dark:bg-slate-800/60 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}

          {/* CV call-to-action card */}
          <Reveal delay={100} className="h-full">
            <div className="flex h-full flex-col items-start justify-center rounded-2xl border border-dashed border-slate-300 p-6 dark:border-slate-700">
              <p className="text-lg font-semibold">More on my CV</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Grab a copy of my resume for the full details behind these projects and my
                experience.
              </p>
              <a
                href={personal.resume}
                download="Asyraf-Arif-Resume-2026.pdf"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
