import Reveal from "@/components/Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 max-w-2xl sm:mb-16">
      <p className="font-mono text-sm font-semibold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
      {description ? (
        <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">{description}</p>
      ) : null}
    </Reveal>
  );
}
