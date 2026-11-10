// src/components/About.js
import { FaUserTie } from "react-icons/fa";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  "React.js",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "PHP",
  "Ant Design",
  "Chakra UI",
];

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "2", label: "Products Built" },
  { value: "10+", label: "Technologies" },
];

export default function About() {
  const ref = useRef();

  useEffect(() => {
    gsap.fromTo(
      ref.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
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
      id="about"
      className="relative flex min-h-screen items-center overflow-hidden border-t border-[var(--border-color)] bg-[var(--surface)] px-6 py-20"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-amber-100/70 blur-3xl dark:bg-amber-500/10" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-stone-200/60 blur-3xl dark:bg-amber-700/10" />

      <div ref={ref} className="relative z-10 max-w-3xl mx-auto text-center">
        <span className="mb-5 inline-block rounded-full bg-[var(--brand-accent-soft)] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--brand-accent)] shadow-sm md:text-sm">
          Get to know me
        </span>

        <FaUserTie className="mx-auto mb-6 text-4xl text-[var(--brand-accent)] md:text-5xl" />
        <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)] md:text-3xl">
          About Me
        </h2>
        <p className="mb-10 text-base leading-relaxed text-[var(--text-secondary)] md:text-xl">
          I&apos;m a seasoned Front-End Developer with a strong foundation in HTML, CSS,
          JavaScript, and expertise in React, Next.js, Tailwind CSS, Bootstrap, Ant
          Design, Chakra UI, and Syncfusion UI. My backend knowledge includes Node.js,
          Express.js, MongoDB, MySQL, and PHP — making me well-equipped to build
          full-stack solutions with a design-first approach.
        </p>

        <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-10">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface-muted)] px-2 py-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <p className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-[var(--brand-accent)] to-[var(--brand-accent-strong)] bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] font-medium text-[var(--text-secondary)] md:text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-2 md:gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[var(--border-color)] bg-[var(--surface-muted)] px-4 py-1.5 text-xs font-medium text-[var(--text-primary)] shadow-sm transition hover:-translate-y-0.5 hover:border-[var(--brand-accent)] hover:shadow-md md:text-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
