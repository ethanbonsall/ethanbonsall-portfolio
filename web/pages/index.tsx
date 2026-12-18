import Courses from "../components/Portfolio/classes";
import Header from "../components/Portfolio/headerNew";
import Web from "../components/Portfolio/projects";
import Education from "../components/Portfolio/education";
import Skills from "../components/Portfolio/skills";
import Experience from "../components/Portfolio/experience";
import NavBar from "../components/Portfolio/navbar";
import Head from "next/head";
import { Mail, ArrowUpRight } from "lucide-react";

const Portfolio = () => {
  return (
    <div
      className="bg-background flex flex-col items-center min-h-screen text-text"
      id="home"
    >
      <Head>
        <title>Ethan Bonsall</title>
        <meta
          name="description"
          content="Ethan Bonsall's personal portfolio showcasing software engineering, machine learning research, projects, and education."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <NavBar />
      <Header />
      <Experience />
      <Web />
      <Education />
      <Courses />
      <Skills />

      <footer className="w-full border-t border-white/[0.08] bg-neutral-950/60 px-4 sm:px-8 lg:px-12 py-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="text-lg font-bold tracking-tight">
              Ethan <span className="text-primary">Bonsall</span>
            </div>
            <p className="text-xs sm:text-sm text-text/55 mt-1">
              Computer Science &amp; Data Science @ UNC Chapel Hill
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
            <a
              href="mailto:ethanbonsall50@gmail.com"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-text/80 hover:text-emerald-300 hover:border-emerald-500/40 transition-all"
            >
              <Mail className="w-3.5 h-3.5 text-primary" />
              ethanbonsall50@gmail.com
            </a>
            <a
              href="https://tools.ethanbonsall.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-text/80 hover:text-text hover:border-white/25 transition-all"
            >
              Homebase
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com/ethanbonsall"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-text/80 hover:text-text hover:border-white/25 transition-all"
            >
              GitHub
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/ethanbonsall/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-text/80 hover:text-text hover:border-white/25 transition-all"
            >
              LinkedIn
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
