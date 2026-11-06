// src/components/Footer.js
import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope } from "react-icons/fa";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { icon: FaWhatsapp, href: "https://wa.me/918860131912", label: "WhatsApp" },
  { icon: FaGithub, href: "https://github.com/mohdsazidkhan", label: "GitHub" },
  { icon: FaLinkedin, href: "https://linkedin.com/in/mohdsazidkhan", label: "LinkedIn" },
  { icon: FaEnvelope, href: "mailto:support@mohdsazidkhan.com", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--border-color)] bg-[var(--page-bg)] px-4 pb-6 pt-10 text-center">
      <div className="flex flex-wrap justify-center gap-6 mb-5">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm font-medium text-[var(--text-secondary)] transition hover:text-[var(--brand-accent)]"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex justify-center gap-4 mb-6">
        {socials.map(({ icon: Icon, href, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--surface)] text-[var(--text-secondary)] shadow-sm transition hover:-translate-y-0.5 hover:text-[var(--brand-accent)] hover:shadow-md"
          >
            <Icon size={14} />
          </a>
        ))}
      </div>

      <p className="text-sm text-[var(--text-primary)] md:text-base">
        &copy; {new Date().getFullYear()} Mohd Sazid Khan. All rights reserved.
      </p>
      <a
        href="#home"
        className="mt-2 inline-block text-xs font-medium text-[var(--brand-accent)] hover:underline md:text-sm"
      >
        Back to top ↑
      </a>
    </footer>
  );
}
