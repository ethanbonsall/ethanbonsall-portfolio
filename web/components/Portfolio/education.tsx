const Education = () => {
  return (
    <section
      className="bg-background text-text px-4 sm:px-8 lg:px-12 py-14 md:py-20 w-full scroll-mt-24"
      id="education"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-8 md:mb-10">
          <span className="gradient-text">Education</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Degree card */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-2 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-primary">
                    University of North Carolina at Chapel Hill
                  </h3>
                  <p className="text-sm text-text/60 font-mono mt-1">
                    Chapel Hill, NC &middot; Aug 2023 – May 2027
                  </p>
                </div>

                <span className="shrink-0 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1 text-xs font-mono font-semibold text-emerald-300">
                  3.7 GPA
                </span>
              </div>

              <p className="text-base sm:text-lg font-medium text-text mt-3">
                B.S. in Computer Science &amp; B.S. in Data Science
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-white/[0.06]">
              <span className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-mono text-text/80">
                Dean&apos;s List (2023–2027)
              </span>
            </div>
          </div>

          {/* University Leadership card */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-text/55 mb-1">
                University Leadership
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-primary">
                Project Manager
              </h3>
              <p className="text-sm font-medium text-text/85 mt-0.5 mb-3">
                Computer Science &amp; Social Good
              </p>

              <ul className="space-y-2 text-sm text-text/75 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/70" />
                  <span>
                    Led development of a pet adoption platform integrating a
                    React frontend with Python &amp; FastAPI backend services.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/70" />
                  <span>
                    Built automated web scraping and data processing pipelines to
                    maintain adoption records in a relational database.
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-white/[0.06]">
              {["React", "Python", "FastAPI", "SQL"].map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-xs font-mono text-text/75"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
