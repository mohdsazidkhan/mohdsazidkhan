// src/components/Projects.js
import { useEffect, useRef } from "react";
import { FaExternalLinkAlt, FaGooglePlay } from "react-icons/fa";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    name: "SUBG QUIZ",
    initials: "SQ",
    tagline: "Play Quizzes, Level Up, Get Certificates",
    desc: "A subscription-based quiz platform with multi-level quizzes, free & premium content for all age groups.",
    webLink: "https://subgquiz.com",
    appLink: "https://play.google.com/store/apps/details?id=com.subgapp",
    surface: "bg-[#F8F9FB] border-[#E4E7EC] dark:bg-[#151725] dark:border-slate-700",
    accentGradient: "from-[#F12727] to-[#F5A524]",
    gradient: "from-[#C91D1D] to-[#9A4F00]",
    taglineColor: "text-[#B91C1C] dark:text-[#FF7777]",
  },
  {
    name: "AAJEXAM",
    initials: "AE",
    tagline: "Prepare Your Exam Today",
    desc: "A mock test & exam preparation platform with Practice Tests, PYQs, Quizzes and performance tracking.",
    webLink: "https://aajexam.com",
    appLink: "https://play.google.com/store/apps/details?id=com.aajexam.app",
    surface: "bg-[#f5f6f7] border-[#e4e4e7] dark:bg-[#151b20] dark:border-slate-700",
    accentGradient: "from-[#45b800] to-[#246000]",
    gradient: "from-[#287A00] to-[#1D5A00]",
    taglineColor: "text-[#1D5A00] dark:text-[#72D34F]",
  },
];

export default function Projects() {
  const ref = useRef();

  useEffect(() => {
    gsap.fromTo(
      ref.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <section
      id="products"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden border-t border-[var(--border-color)] bg-[var(--page-bg)] px-6 py-20"
    >
      <div className="pointer-events-none absolute left-1/4 top-0 h-72 w-72 rounded-full bg-amber-100/40 blur-3xl dark:bg-amber-500/10" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-amber-100/50 blur-3xl dark:bg-amber-500/10" />

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <div className="mb-10 text-center">
          <span className="mb-4 inline-block rounded-full bg-[var(--brand-accent-soft)] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--brand-accent)] shadow-sm md:text-sm">
            What I&apos;ve built
          </span>
          <h2 className="mb-2 text-2xl font-bold text-[var(--text-primary)] md:text-4xl">
            My Own Products
          </h2>
          <p className="text-center text-[var(--text-secondary)]">
            Two products I&apos;ve built and grown end-to-end — web &amp; mobile.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className={`group relative ${project.surface} flex flex-col overflow-hidden rounded-2xl border shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl`}
            >
              <div className={`h-2 bg-gradient-to-r ${project.accentGradient}`} />

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-4 mb-3">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-lg font-bold text-white shadow-md transition group-hover:scale-110 ${project.gradient}`}
                  >
                    {project.initials}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold leading-tight text-[var(--text-primary)] md:text-2xl">
                      {project.name}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-green-700 dark:text-green-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                      Live
                    </span>
                  </div>
                </div>
                <p
                  className={`mb-3 text-sm font-semibold ${project.taglineColor}`}
                >
                  {project.tagline}
                </p>
                <p className="mb-6 flex-1 text-sm text-[var(--text-secondary)]">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={project.webLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full text-white bg-gradient-to-r ${project.gradient} shadow-sm hover:shadow-md hover:scale-[1.03] transition`}
                  >
                    Visit Website <FaExternalLinkAlt size={12} />
                  </a>
                  <a
                    href={project.appLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full border border-[var(--border-color)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-muted)]"
                  >
                    <FaGooglePlay /> Get the App
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
