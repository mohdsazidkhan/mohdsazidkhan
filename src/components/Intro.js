// src/components/Intro.js
import { Typewriter } from 'react-simple-typewriter';
import { FaArrowDown } from 'react-icons/fa';

export default function Intro() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden border-t border-[var(--border-color)] bg-[var(--page-bg)] px-4 py-20 text-center"
    >
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 animate-pulse-slow rounded-full bg-amber-200/50 blur-3xl dark:bg-amber-500/10 md:h-96 md:w-96" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 animate-pulse-slow rounded-full bg-stone-200/70 blur-3xl dark:bg-amber-700/10 md:h-96 md:w-96" />
      <div className="pointer-events-none absolute right-1/4 top-1/3 h-40 w-40 rounded-full bg-yellow-100/70 blur-2xl dark:bg-yellow-500/10" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--border-color)_0.7px,transparent_0.7px)] [background-size:28px_28px] opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="animate-fade-up relative z-10 flex max-w-4xl flex-col items-center">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--surface)]/80 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)] shadow-sm backdrop-blur md:text-sm">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Available for freelance &amp; collabs
        </span>

        <h1 className="mb-5 text-4xl font-extrabold leading-tight tracking-tight text-[var(--text-primary)] sm:text-5xl md:text-7xl">
          Hi, I&apos;m{' '}
          <span className="bg-gradient-to-r from-[var(--brand-accent)] to-[var(--brand-accent-strong)] bg-clip-text text-transparent">
            MOHD SAZID KHAN
          </span>
        </h1>

        <h2 className="mb-4 min-h-[2.5rem] text-lg font-medium text-[var(--text-secondary)] sm:text-2xl md:text-3xl">
          <Typewriter
            words={[
              'Software Engineer 💻',
              'Frontend Expert 🚀',
              'Full Stack Developer 🔧',
              'React + Tailwind Lover 💙',
            ]}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1500}
          />
        </h2>
        <p className="mb-9 max-w-2xl text-sm leading-7 text-[var(--text-secondary)] sm:text-base md:text-lg">
          I build thoughtful digital experiences, from polished interfaces to full-stack products.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="#products"
            className="rounded-full bg-gradient-to-r from-[var(--brand-accent)] to-[var(--brand-accent-strong)] px-6 py-3 text-sm font-semibold text-[var(--brand-button-text)] shadow-lg transition duration-200 hover:-translate-y-0.5 hover:shadow-xl md:text-base"
          >
            View My Products
          </a>
          <a
            href="#contact"
            className="rounded-full border border-[var(--border-color)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-accent)] hover:shadow-md md:text-base"
          >
            Get In Touch
          </a>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 z-10 animate-bounce text-[var(--text-secondary)] transition hover:text-[var(--brand-accent)]"
      >
        <FaArrowDown size={20} />
      </a>
    </section>
  );
}
