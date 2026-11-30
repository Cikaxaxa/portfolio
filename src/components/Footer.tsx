import { copyrightYear, navLinks, personal } from "@/data";

export default function Footer() {

  return (
    <footer className="border-t border-slate-200 py-10 dark:border-slate-800">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-semibold">{personal.name}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {personal.role} · {personal.focus}
            </p>
          </div>
          <nav className="flex flex-wrap justify-center gap-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-500 transition hover:text-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-center gap-2 border-t border-slate-200 pt-6 text-xs text-slate-400 sm:flex-row sm:justify-between dark:border-slate-800 dark:text-slate-500">
          <p>
            © {copyrightYear} {personal.fullName}. All rights reserved.
          </p>
          <p>Built with Next.js & Tailwind CSS — deployed on Vercel.</p>
        </div>
      </div>
    </footer>
  );
}
