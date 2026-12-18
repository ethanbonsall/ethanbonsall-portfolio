/* eslint-disable @next/next/no-img-element */
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

type Tag = "web" | "ai" | "data";

type Project = {
  name: string;
  link?: string;
  git: string;
  description: string;
  photo: string;
  tags: Tag[];
  featured?: boolean;
};

const TAGS: { key: Tag; label: string }[] = [
  { key: "web", label: "Web" },
  { key: "ai", label: "AI" },
  { key: "data", label: "Data" },
];

const projects: Project[] = [
  {
    name: "Homebase",
    link: "https://tools.ethanbonsall.com",
    git: "https://github.com/ethanbonsall/tools",
    photo: "/assets/uploads/homebase.jpg",
    tags: ["web", "data"],
    featured: true,
    description:
      "A unified personal command center built around the philosophy 'Your day, in one place.' Homebase brings together your calendar, to-dos, finances, and personal goals inside a single customizable morning dashboard—letting users choose which modules they see each morning. Built with React, Next.js, TypeScript, and Tailwind CSS with authenticated accounts and persistent state.",
  },
  {
    name: "Pediatric Blue Book",
    link: "https://pediatricbluebook.com",
    git: "https://github.com/ethanbonsall/Pediatric-Blue-Book",
    photo: "/assets/uploads/4pbb.png",
    tags: ["web", "data"],
    featured: true,
    description:
      "A clinical nutrition platform used by dietitians at the University of North Carolina to calculate patient nutrient needs and generate tailored formula recipes. Built with Next.js, TypeScript, Tailwind CSS, and PostgreSQL/Supabase with role-based access and Jest test coverage.",
  },
  {
    name: "AuditTrail",
    git: "https://github.com/ethanbonsall/audit-trail",
    photo: "/assets/uploads/91audittrail.png",
    tags: ["ai", "data"],
    featured: true,
    description:
      "An open-source Python and FastAPI audit logging system using hash-chained records, digital signatures, and encrypted storage to deliver tamper-resistant recordkeeping. Includes anomaly detection, role-based access control, CLI verification tools, and compliance reporting.",
  },
  {
    name: "Magic Hour Portraits",
    link: "https://magichourportraits.com/",
    git: "https://github.com/ethanbonsall/Magic-Hour-Portraits",
    photo: "/assets/uploads/1magic-hour.png",
    tags: ["web"],
    featured: true,
    description:
      "A full-stack website built for a photography business. The frontend is developed with Next.js and Tailwind CSS and deployed via Vercel, paired with a Supabase backend serving as both the database and API layer for seamless booking and media management.",
  },
  {
    name: "Postprofundus",
    link: "https://postprofundus.org",
    git: "https://github.com/ethanbonsall/Postprofundus",
    photo: "/assets/uploads/9postprofundus.png",
    tags: ["web"],
    description:
      "A designer and lifestyle website built for a client, featuring immersive 3D renderings and an integrated online shop for apparel purchases. Built with Next.js, React, Three.js, and TypeScript for an interactive, performance-optimized experience.",
  },
  {
    name: "Chad GPT",
    git: "https://github.com/comp423-25s/csxl-a2",
    photo: "/assets/uploads/3chad-gpt.png",
    tags: ["web", "ai"],
    description:
      "An AI assistant developed for the UNC Computer Science website using Angular and ChatGPT. Interprets natural-language prompts into API requests so students can check class availability, reserve study rooms, and schedule time with TAs.",
  },
  {
    name: "Bonsai Property Care",
    link: "https://bonsaipropertycare.com/",
    git: "https://github.com/ethanbonsall/bonsai-property-care",
    photo: "/assets/uploads/2bonsai-property-care.png",
    tags: ["web"],
    description:
      "A full-stack web platform for a property care business built with Next.js, Tailwind CSS, and Vercel, backed by Supabase for client inquiry workflows and service data management.",
  },
  {
    name: "Study Buddy",
    link: "https://study-buddy-center.vercel.app/login",
    git: "https://github.com/ethanbonsall/study-buddy",
    photo: "/assets/uploads/5study-buddy.png",
    tags: ["web"],
    description:
      "An all-in-one collaborative study platform designed for students, featuring shared notes, live collaborative documents, study channels, and virtual study rooms powered by Next.js and Supabase Realtime.",
  },
  {
    name: "Beautiful Together",
    link: "https://beautiful-together-next.vercel.app/tinder-page",
    git: "https://github.com/cssgunc/beautiful-together-next",
    photo: "/assets/uploads/7beautiful.png",
    tags: ["web", "data"],
    description:
      "A pet adoption platform built for the animal sanctuary Beautiful Together with React, Python, FastAPI, and Supabase, featuring preference matching, a pet ranking workflow, and automated animal record pipelines.",
  },
  {
    name: "Ethan's Birthday",
    link: "https://www.ethanbonsall.com/birthday",
    git: "https://github.com/ethanbonsall/ethanbonsall-portfolio",
    photo: "/assets/uploads/6party.png",
    tags: ["web", "data"],
    description:
      "An interactive celebration app with RSVP submissions, photo uploads, and a shared Spotify playlist built with Next.js, Tailwind CSS, Supabase storage, and the Spotify API.",
  },
  {
    name: "Not Wordle",
    link: "https://not-wordle-mu.vercel.app/",
    git: "https://github.com/ethanbonsall/not-wordle",
    photo: "/assets/uploads/8wordle.png",
    tags: ["web"],
    description:
      "A responsive Wordle clone with keyboard state tracking and animated tile feedback built with React and Tailwind CSS.",
  },
];

const ProjectLinks = ({ link, git, name }: { link?: string; git: string; name: string }) => (
  <div className="flex items-center gap-1.5 shrink-0">
    {link && (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${name} live site`}
        className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/10 bg-white/[0.04] text-text/75 hover:text-emerald-300 hover:border-emerald-500/40 hover:bg-emerald-500/10 transition-all"
      >
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    )}
    <a
      href={git}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${name} on GitHub`}
      className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/10 bg-white/[0.04] text-text/75 hover:text-white hover:border-white/30 hover:bg-white/10 transition-all"
    >
      <Github className="w-3.5 h-3.5" />
    </a>
  </div>
);

const Web = () => {
  const [activeTags, setActiveTags] = useState<Tag[]>([]);

  const filtered = useMemo(() => {
    if (activeTags.length === 0) return projects;
    return projects.filter((p) => activeTags.some((t) => p.tags.includes(t)));
  }, [activeTags]);

  const majors = useMemo(() => {
    const featured = filtered.filter((p) => p.featured);
    const picked = [...featured, ...filtered.filter((p) => !p.featured)];
    return picked.slice(0, 2);
  }, [filtered]);

  const minors = useMemo(() => {
    const majorNames = new Set(majors.map((m) => m.name));
    return filtered.filter((p) => !majorNames.has(p.name));
  }, [filtered, majors]);

  const toggleTag = (t: Tag) => {
    setActiveTags((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
    );
  };

  const clear = () => setActiveTags([]);

  return (
    <section
      className="bg-background text-text px-4 sm:px-8 lg:px-12 py-16 md:py-24 w-full scroll-mt-24"
      id="projects"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            <span className="gradient-text">Projects</span>
          </h2>

          {/* Filter controls */}
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] p-1 self-start sm:self-auto">
            <button
              type="button"
              onClick={clear}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                activeTags.length === 0
                  ? "bg-primary text-neutral-950 font-semibold"
                  : "text-text/70 hover:text-text"
              }`}
            >
              All
            </button>
            {TAGS.map((t) => {
              const on = activeTags.includes(t.key);
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => toggleTag(t.key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    on
                      ? "bg-primary text-neutral-950 font-semibold"
                      : "text-text/70 hover:text-text"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two flagship projects */}
        {majors.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {majors.map((p, idx) => (
              <motion.article
                key={p.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                viewport={{ once: true, margin: "-40px" }}
                className="glass-card project-card rounded-2xl overflow-hidden group flex flex-col"
              >
                <div className="relative overflow-hidden bg-neutral-900">
                  {p.link ? (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <img
                        src={p.photo}
                        alt={p.name}
                        className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </a>
                  ) : (
                    <img
                      src={p.photo}
                      alt={p.name}
                      className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-transparent" />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-3 mb-3">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-text group-hover:text-emerald-300 transition-colors">
                          {p.name}
                        </h3>
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {p.tags.map((t) => (
                            <span
                              key={t}
                              className="text-[11px] font-mono uppercase px-2 py-0.5 rounded-md border border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <ProjectLinks link={p.link} git={p.git} name={p.name} />
                    </div>

                    <p className="text-text/75 text-sm sm:text-[15px] leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Remaining projects grid */}
        {minors.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {minors.map((p, idx) => (
              <motion.article
                key={p.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: (idx % 3) * 0.04 }}
                viewport={{ once: true, margin: "-30px" }}
                className="glass-card project-card rounded-2xl overflow-hidden group flex flex-col"
              >
                <div className="relative overflow-hidden bg-neutral-900">
                  {p.link ? (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <img
                        src={p.photo}
                        alt={p.name}
                        className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </a>
                  ) : (
                    <img
                      src={p.photo}
                      alt={p.name}
                      className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex justify-between items-start gap-2 mb-2.5">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-text group-hover:text-emerald-300 transition-colors">
                        {p.name}
                      </h3>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md border border-white/10 bg-white/[0.04] text-text/70"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ProjectLinks link={p.link} git={p.git} name={p.name} />
                  </div>

                  <p className="text-text/70 text-xs sm:text-sm leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-text/60 text-sm py-8">
            No projects match those filters.
          </div>
        )}
      </div>
    </section>
  );
};

export default Web;
