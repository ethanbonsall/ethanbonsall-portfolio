/* eslint-disable @next/next/no-html-link-for-pages */
export default function NameLogo() {
  return (
    <a
      href="/#home"
      aria-label="Ethan Bonsall Home"
      className="group relative inline-flex items-center justify-center h-9 px-3 rounded-xl border border-white/15 bg-white/[0.04] hover:border-emerald-400/50 hover:bg-emerald-500/10 transition-all duration-200"
    >
      <span className="font-sans font-bold tracking-tight text-base sm:text-lg text-text group-hover:text-white transition-colors">
        E<span className="text-primary">B</span>
      </span>
    </a>
  );
}
