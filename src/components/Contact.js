// src/components/Contact.js
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const socials = [
  {
    icon: FaWhatsapp,
    href: "https://wa.me/918860131912",
    label: "WhatsApp",
    hover: "hover:bg-green-600 hover:text-white",
  },
  {
    icon: FaGithub,
    href: "https://github.com/mohdsazidkhan",
    label: "GitHub",
    hover: "hover:bg-gray-900 hover:text-white",
  },
  {
    icon: FaLinkedin,
    href: "https://linkedin.com/in/mohdsazidkhan",
    label: "LinkedIn",
    hover: "hover:bg-blue-700 hover:text-white",
  },
  {
    icon: FaEnvelope,
    href: "mailto:support@mohdsazidkhan.com",
    label: "Email",
    hover: "hover:bg-red-600 hover:text-white",
  },
];

export default function Contact() {
  const ref = useRef();

  useEffect(() => {
    gsap.fromTo(
      ref.current,
      { y: 60, opacity: 0 },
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
      id="contact"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden border-t border-[var(--border-color)] bg-[var(--surface)] px-6 py-20"
    >
      <div className="pointer-events-none absolute right-1/4 top-0 h-72 w-72 rounded-full bg-amber-100/60 blur-3xl dark:bg-amber-500/10" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-stone-200/60 blur-3xl dark:bg-stone-500/10" />

      <div className="relative z-10 mx-auto w-full max-w-xl rounded-3xl border border-[var(--border-color)] bg-[var(--surface-muted)] px-6 py-10 text-center shadow-xl md:px-10 md:py-14">
        <span className="mb-5 inline-block rounded-full bg-[var(--brand-accent-soft)] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--brand-accent)] shadow-sm md:text-sm">
          Let&apos;s talk
        </span>
        <h2 className="mb-4 text-3xl font-bold text-[var(--text-primary)] md:text-4xl">
          Let&apos;s Connect
        </h2>
        <p className="mb-8 text-base text-[var(--text-secondary)] md:text-lg">
          Reach out to me anytime on the platforms below 👇
        </p>

        <div className="flex justify-center flex-wrap gap-5 md:gap-6">
          {socials.map(({ icon: Icon, href, label, hover }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="group flex flex-col items-center gap-2"
            >
              <span
                className={`flex h-14 w-14 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--surface)] text-2xl text-[var(--text-primary)] shadow-md transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg ${hover}`}
              >
                <Icon />
              </span>
              <span className="text-xs font-medium text-[var(--text-secondary)]">{label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
