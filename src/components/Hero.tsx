import Reveal from "@/components/Reveal";
import { personal, stats } from "@/data";
import { ChevronDown, Download, MapPin } from "@/components/Icons";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-28">
      {/* Decorative background: soft grid + gradient glow */}
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(60%_60%_at_50%_35%,black,transparent)]" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/30 via-cyan-400/20 to-transparent blur-3xl dark:from-indigo-500/20 dark:via-cyan-400/10" />

      <div className="mx-auto max-w-6xl px-6 text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to new opportunities
          </span>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="mt-8 text-4xl font-bold tracking-tight sm:text-6xl">
            {"Hi, I'm "}
            <span className="bg-gradient-to-r from-indigo-500 via-sky-400 to-cyan-400 bg-clip-text text-transparent">
              {personal.name}
            </span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-5 text-xl font-semibold sm:text-2xl">
            {personal.role}{" "}
            <span className="font-normal text-slate-400 dark:text-slate-500">·</span>{" "}
            <span className="text-slate-700 dark:text-slate-300">{personal.focus}</span>
          </p>
        </Reveal>

        <Reveal delay={300}>
          <p className="mx-auto mt-6 flex max-w-2xl items-center justify-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            <MapPin className="h-4 w-4 shrink-0" />
            {personal.location}
          </p>
        </Reveal>

        <Reveal delay={400}>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">
            I build cross-platform apps with{" "}
            <span className="font-semibold text-slate-900 dark:text-slate-100">Flutter</span> and
            the <span className="font-semibold text-slate-900 dark:text-slate-100">Django</span>{" "}
            APIs that power them — shipped to{" "}
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              Web, Android and iOS
            </span>
            , from UI/UX design all the way to production deployment.
          </p>
        </Reveal>

        <Reveal delay={500}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              className="rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:opacity-90"
            >
              View my projects
            </a>
            <a
              href={personal.resume}
              download="Asyraf-Arif-Resume-2026.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/60 px-7 py-3 text-sm font-semibold backdrop-blur transition hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-900/60 dark:hover:border-indigo-500"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
            <a
              href="#contact"
              className="text-sm font-semibold text-indigo-600 underline-offset-4 transition hover:underline dark:text-indigo-400"
            >
              Get in touch →
            </a>
          </div>
        </Reveal>

        <Reveal delay={600}>
          <dl className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white/70 p-5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/50"
              >
                <dd className="bg-gradient-to-r from-indigo-500 to-cyan-400 bg-clip-text text-3xl font-bold text-transparent">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={700} className="mt-14 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to the about section"
            className="text-slate-400 transition hover:text-indigo-500 dark:text-slate-500 dark:hover:text-indigo-400"
          >
            <ChevronDown className="h-6 w-6 animate-bounce" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
