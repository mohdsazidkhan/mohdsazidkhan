import { useEffect, useState } from "react";
import { FaBars, FaMoon, FaSun, FaTimes } from "react-icons/fa";
import Image from "next/image";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Contact", href: "#contact" },
];

const resumeUrl = "https://drive.google.com/file/d/10_JmOsSd_1bAbB9xRywTAjcbiqQS4hMg/view";

export default function Navbar({ isDarkMode, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const themeToggle = (
    <button
      type="button"
      onClick={onToggleTheme}
      aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
      title={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--surface)] text-[var(--brand-accent)] shadow-sm transition hover:-translate-y-0.5 hover:border-[var(--brand-accent)] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
    >
      {isDarkMode ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
    </button>
  );

  return (
    <>
      <nav
        className={`sticky top-0 z-50 border-b border-[var(--border-color)] bg-[var(--surface)]/90 backdrop-blur-xl transition-shadow duration-300 ${
          scrolled ? "shadow-md" : "shadow-none"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" className="flex items-center gap-2 dark:rounded-lg dark:bg-white dark:px-2 dark:py-1">
            <Image src="/logo-nav.png" alt="MOHD SAZID KHAN" width={346} height={300} className="h-9 w-auto md:h-11" />
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium uppercase tracking-wide text-[var(--text-secondary)] transition hover:text-[var(--brand-accent)] after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[var(--brand-accent)] after:transition-all after:content-[''] hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[var(--brand-accent)] px-4 py-2 text-sm font-semibold text-[var(--brand-button-text)] shadow-sm transition hover:-translate-y-0.5 hover:bg-[var(--brand-accent-hover)] hover:shadow-md"
            >
              Resume
            </a>
            {themeToggle}
          </div>

          <div className="flex items-center gap-3 md:hidden">
            {themeToggle}
            {!open && (
              <button
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className="text-xl text-gray-800 dark:text-slate-200"
              >
                <FaBars />
              </button>
            )}
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-50 h-full w-full transform bg-[var(--surface)] transition-transform duration-300 ease-out md:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-color)] px-6 py-4">
          <Image src="/logo-nav.png" alt="MOHD SAZID KHAN" width={346} height={300} className="h-9 w-auto rounded-lg dark:bg-white dark:p-1" />
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="text-xl text-gray-800 dark:text-slate-200"
          >
            <FaTimes />
          </button>
        </div>

        <div className="flex flex-col px-6 py-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-[var(--border-color)] py-4 text-lg font-medium uppercase tracking-wide text-[var(--text-secondary)] transition hover:text-[var(--brand-accent)]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 rounded-full bg-[var(--brand-accent)] px-5 py-3 text-center text-sm font-semibold text-[var(--brand-button-text)] shadow-sm transition hover:bg-[var(--brand-accent-hover)]"
          >
            Preview Resume
          </a>
          <div className="mt-6 flex items-center justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--surface-muted)] p-4">
            <span className="text-sm font-medium text-[var(--text-secondary)]">
              {isDarkMode ? "Dark mode" : "Light mode"}
            </span>
            {themeToggle}
          </div>
        </div>
      </div>
    </>
  );
}
