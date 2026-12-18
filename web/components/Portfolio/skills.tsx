/* eslint-disable @next/next/no-img-element */
import java from "@/public/assets/logos/java.png";
import python from "@/public/assets/logos/python.png";
import javascript from "@/public/assets/logos/javaScript.png";
import typescript from "@/public/assets/logos/typeScript.png";
import cpp from "@/public/assets/logos/cpp.png";
import sql from "@/public/assets/logos/sql.png";
import react from "@/public/assets/logos/react-1.svg";
import angular from "@/public/assets/logos/angular.png";
import expressjs from "@/public/assets/logos/expressjs.png";
import nextjs from "@/public/assets/logos/nextjs.png";
import pandas from "@/public/assets/logos/pandas.svg";
import postgres from "@/public/assets/logos/postgres.png";
import supabase from "@/public/assets/logos/supabase.jpg";
import tableau from "@/public/assets/logos/tableau.png";
import tensorflow from "@/public/assets/logos/tensorflow.png";
import css from "@/public/assets/logos/css.svg";
import html from "@/public/assets/logos/html.png";

type LogoSkill = {
  src: { src: string };
  name: string;
  bg?: boolean;
};

const languages: LogoSkill[] = [
  { src: python, name: "Python" },
  { src: typescript, name: "TypeScript" },
  { src: javascript, name: "JavaScript" },
  { src: sql, name: "SQL" },
  { src: java, name: "Java" },
  { src: cpp, name: "C++" },
];

const frameworks: LogoSkill[] = [
  { src: react, name: "React" },
  { src: nextjs, name: "Next.js", bg: true },
  { src: angular, name: "Angular" },
  { src: expressjs, name: "Node / Express" },
  { src: tensorflow, name: "TensorFlow" },
  { src: pandas, name: "Pandas", bg: true },
  { src: postgres, name: "PostgreSQL" },
  { src: supabase, name: "Supabase" },
];

const tools: LogoSkill[] = [
  { src: tableau, name: "Tableau" },
  { src: html, name: "HTML", bg: true },
  { src: css, name: "CSS" },
];

const additionalStack = [
  "PyTorch",
  "FastAPI",
  "NumPy",
  "SciPy",
  "MNE-Python",
  "Three.js",
  "Azure Databricks",
  "Azure Blob Storage",
  "Azure ML",
  "AWS",
  "Docker",
  "GitHub Actions",
  "GitLab CI/CD",
  "Power BI",
  "Tailwind CSS",
];

const SkillGroup = ({
  title,
  items,
  colsClass,
}: {
  title: string;
  items: LogoSkill[];
  colsClass: string;
}) => (
  <div className="mb-10">
    <h3 className="text-sm font-mono uppercase tracking-wider text-text/60 mb-4">
      {title}
    </h3>
    <div className={`grid ${colsClass} gap-3 sm:gap-4`}>
      {items.map((tech) => (
        <div
          key={tech.name}
          className="glass-card rounded-xl p-4 flex flex-col items-center justify-center group"
        >
          <img
            src={tech.src.src}
            alt={tech.name}
            className={`w-10 h-10 sm:w-12 sm:h-12 object-contain transition-transform duration-300 group-hover:scale-110 ${
              tech.bg ? "bg-white/10 rounded-lg p-1.5" : ""
            }`}
          />
          <span className="text-xs sm:text-sm font-medium mt-2.5 text-text/80 text-center">
            {tech.name}
          </span>
        </div>
      ))}
    </div>
  </div>
);

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-background text-text px-4 sm:px-8 lg:px-12 py-16 md:py-24 w-full scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-8 md:mb-10">
          <span className="gradient-text">Skills &amp; Technologies</span>
        </h2>

        <SkillGroup
          title="Languages"
          items={languages}
          colsClass="grid-cols-2 sm:grid-cols-3 md:grid-cols-6"
        />

        <SkillGroup
          title="Frameworks, ML & Databases"
          items={frameworks}
          colsClass="grid-cols-2 sm:grid-cols-4 lg:grid-cols-8"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider text-text/60 mb-4">
              Core Web &amp; BI
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {tools.map((tech) => (
                <div
                  key={tech.name}
                  className="glass-card rounded-xl p-4 flex flex-col items-center justify-center group"
                >
                  <img
                    src={tech.src.src}
                    alt={tech.name}
                    className={`w-10 h-10 object-contain transition-transform duration-300 group-hover:scale-110 ${
                      tech.bg ? "bg-white/10 rounded-lg p-1.5" : ""
                    }`}
                  />
                  <span className="text-xs font-medium mt-2.5 text-text/80 text-center">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-mono uppercase tracking-wider text-text/60 mb-4">
              ML, Cloud &amp; DevOps Ecosystem
            </h3>
            <div className="glass-card rounded-2xl p-5 sm:p-6">
              <div className="flex flex-wrap gap-2">
                {additionalStack.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs sm:text-sm font-mono text-text/85 hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
