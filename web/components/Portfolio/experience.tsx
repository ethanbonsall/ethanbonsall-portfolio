import { motion } from "framer-motion";

type HighlightSegment = {
  text: string;
  strong?: boolean;
};

type ExperienceItem = {
  role: string;
  company: string;
  location?: string;
  period: string;
  badge: string;
  bullets: HighlightSegment[][];
  skills: string[];
};

const experiences: ExperienceItem[] = [
  {
    role: "Machine Learning Research Assistant",
    company: "University of North Carolina – AMPLab",
    location: "Chapel Hill, NC",
    period: "Aug 2026 – Dec 2026",
    badge: "5 mos",
    bullets: [
      [
        { text: "Migrated and processed EEG datasets from " },
        { text: "approximately 200 patients", strong: true },
        { text: " using " },
        { text: "Microsoft Azure Blob Storage, Python, and Pandas", strong: true },
        {
          text: ", preparing clinical recordings for machine learning research and generative modeling.",
        },
      ],
      [
        { text: "Developed and trained " },
        { text: "Generative Adversarial Networks", strong: true },
        { text: " using " },
        { text: "PyTorch, NumPy, and SciPy", strong: true },
        {
          text: " to generate synthetic EEG recordings, implementing preprocessing and statistical validation pipelines with ",
        },
        { text: "MNE-Python", strong: true },
        { text: " to evaluate similarity to real patient brain activity." },
      ],
      [
        { text: "Evaluated generated EEG signals through " },
        {
          text: "power spectral density, spectral slope, and statistical analysis",
          strong: true,
        },
        { text: ", extending research to " },
        { text: "patient-specific generative models", strong: true },
        {
          text: " to explore digital twin applications and potential treatment effects.",
        },
      ],
    ],
    skills: [
      "PyTorch",
      "Python",
      "Pandas",
      "NumPy",
      "SciPy",
      "MNE-Python",
      "Azure Blob Storage",
      "GANs",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Marsh McLennan Agency",
    location: "Raleigh, NC",
    period: "May 2026 – Jul 2026",
    badge: "3 mos",
    bullets: [
      [
        { text: "Built and architected a " },
        { text: "HIPAA-compliant patient analytics dashboard", strong: true },
        { text: " using " },
        { text: "Azure Databricks, Node.js, and FastAPI", strong: true },
        {
          text: ", providing nurses, doctors, and pharmacists with a centralized view of patient data and deeper insights into cost drivers and healthcare utilization trends.",
        },
      ],
      [
        {
          text: "Developed backend APIs and data workflows to analyze patient information, ",
        },
        { text: "identify high-cost claimants", strong: true },
        { text: ", and generate " },
        { text: "predictive rules", strong: true },
        {
          text: " based on utilization patterns, enabling proactive intervention before costs escalate.",
        },
      ],
      [
        { text: "Implemented user management features, including " },
        {
          text: "patient flagging, comments, and customizable detection rules",
          strong: true,
        },
        {
          text: ", creating the first platform of its kind at Marsh McLennan to improve data accessibility, streamline clinical decision-making, and reduce large claim costs for consulting clients.",
        },
      ],
    ],
    skills: [
      "Azure Databricks",
      "Node.js",
      "FastAPI",
      "Python",
      "React",
      "TypeScript",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Sheetz",
    location: "Pittsburgh, PA (remote)",
    period: "May 2025 – Feb 2026",
    badge: "10 mos",
    bullets: [
      [
        {
          text: "Supported service operations by updating mobile app integration to use the ",
        },
        { text: "Ignite loyalty service", strong: true },
        { text: " by rewriting API connection logic in " },
        { text: "Python", strong: true },
        {
          text: " services, replacing legacy endpoints, and aligning with new ",
        },
        { text: "Databricks", strong: true },
        { text: " pipeline acceptance criteria." },
      ],
      [
        { text: "Built automated validation and ticketing workflows using " },
        { text: "GitLab CI/CD", strong: true },
        { text: " that trigger " },
        { text: "ServiceNow", strong: true },
        { text: " tickets via API when pipeline checks fail." },
      ],
      [
        { text: "Implemented " },
        { text: "Python-based automation", strong: true },
        { text: " to audit " },
        { text: "2,000+ tables", strong: true },
        { text: " for metadata compliance, improving data governance." },
      ],
      [
        { text: "Created a pipeline utilization analysis job in " },
        { text: "Databricks", strong: true },
        { text: " using " },
        { text: "SQL and Python", strong: true },
        { text: " to identify unused jobs, " },
        { text: "reducing Databricks daily job costs by 15%", strong: true },
        { text: "." },
      ],
      [
        { text: "Supported internal reporting and monitoring with " },
        { text: "Power BI and SQL", strong: true },
        { text: ", improving visibility into pipeline health and data quality metrics." },
      ],
    ],
    skills: [
      "Python",
      "SQL",
      "Databricks",
      "GitLab CI/CD",
      "ServiceNow",
      "Power BI",
    ],
  },
  {
    role: "Freelance Web Developer",
    company: "Self Employed",
    period: "Jul 2023 – Jan 2026",
    badge: "2 yrs 7 mos",
    bullets: [
      [
        { text: "Designed, developed, and deployed custom " },
        { text: "full-stack web applications", strong: true },
        { text: " using " },
        {
          text: "Next.js, React, TypeScript, PostgreSQL, and Tailwind CSS",
          strong: true,
        },
        { text: "." },
      ],
      [
        { text: "Built responsive, " },
        { text: "SEO-optimized", strong: true },
        {
          text: " websites with features including appointment scheduling, content management, e-commerce, and interactive ",
        },
        { text: "3D", strong: true },
        { text: " experiences." },
      ],
      [
        {
          text: "Collaborated with clients and healthcare professionals to deliver tailored solutions, including a ",
        },
        { text: "HIPAA-compliant", strong: true },
        {
          text: " application that automated pediatric nutrient calculations.",
        },
      ],
      [
        {
          text: "Managed projects from requirements gathering through deployment and ongoing maintenance.",
        },
      ],
    ],
    skills: ["Next.js", "React", "TypeScript", "PostgreSQL", "Tailwind CSS"],
  },
];

const Experience = () => {
  return (
    <section
      className="bg-background text-text px-4 sm:px-8 lg:px-12 py-14 md:py-20 w-full scroll-mt-24"
      id="experience"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-8 md:mb-10">
          <span className="gradient-text">Experience</span>
        </h2>

        <div className="relative pl-6 sm:pl-8 space-y-6 md:space-y-8">
          <div className="absolute left-[7px] sm:left-[9px] top-3 bottom-3 w-px bg-gradient-to-b from-emerald-500/70 via-emerald-500/25 to-transparent" />

          {experiences.map((exp, idx) => (
            <motion.article
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.04 }}
              viewport={{ once: true, margin: "-40px" }}
              className="relative glass-card rounded-2xl p-5 sm:p-6 md:p-7"
            >
              <div className="absolute -left-[25px] sm:-left-[31px] top-7 w-3.5 h-3.5 rounded-full border-2 border-background bg-emerald-500/85 ring-4 ring-emerald-500/15" />

              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-primary tracking-tight">
                    {exp.role}
                  </h3>
                  <p className="text-sm sm:text-base text-text/85 font-medium mt-0.5">
                    {exp.company}
                    {exp.location && (
                      <span className="text-text/55 font-normal">
                        {" "}
                        &middot; {exp.location}
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs sm:text-sm font-mono text-text/65">
                    {exp.period}
                  </span>
                  <span className="rounded-full bg-white/[0.06] border border-white/10 px-2.5 py-0.5 text-xs font-medium text-text/80">
                    {exp.badge}
                  </span>
                </div>
              </div>

              <ul className="space-y-2 text-sm sm:text-[15px] text-text/75 leading-relaxed">
                {exp.bullets.map((segments, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/70" />
                    <span>
                      {segments.map((seg, sIdx) =>
                        seg.strong ? (
                          <strong
                            key={sIdx}
                            className="text-text font-semibold"
                          >
                            {seg.text}
                          </strong>
                        ) : (
                          <span key={sIdx}>{seg.text}</span>
                        )
                      )}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-white/[0.06]">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-mono text-text/75"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
