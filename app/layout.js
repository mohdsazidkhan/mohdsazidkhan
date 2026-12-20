import Script from "next/script";
import "../src/index.css";

const siteUrl = "https://mohdsazidkhan.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mohd Sazid Khan | Software Engineer & Frontend Developer",
    template: "%s | Mohd Sazid Khan",
  },
  description:
    "Mohd Sazid Khan is a software engineer and frontend developer building thoughtful web experiences with React, Next.js, and modern UI technologies.",
  applicationName: "Mohd Sazid Khan Portfolio",
  authors: [{ name: "Mohd Sazid Khan", url: siteUrl }],
  creator: "Mohd Sazid Khan",
  alternates: { canonical: "/" },
  keywords: [
    "Mohd Sazid Khan",
    "Frontend Developer",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "MERN Stack Developer",
    "Full Stack Developer",
    "SUBG QUIZ",
    "AAJ EXAM",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Mohd Sazid Khan",
    title: "Mohd Sazid Khan | Senior Software Engineer & Frontend Developer",
    description:
      "I build thoughtful digital experiences, from polished interfaces to full-stack products.",
    images: [{ url: "/logo512.png", width: 512, height: 512, alt: "Mohd Sazid Khan" }],
  },
  twitter: {
    card: "summary",
    title: "Mohd Sazid Khan | Senior Software Engineer & Frontend Developer",
    description:
      "I build thoughtful digital experiences, from polished interfaces to full-stack products.",
    images: ["/logo512.png"],
  },
  icons: { icon: "/favicon.ico", apple: "/logo192.png" },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohd Sazid Khan",
  url: siteUrl,
  jobTitle: "Senior Software Engineer & Frontend Developer",
  sameAs: [
    "https://github.com/mohdsazidkhan",
    "https://linkedin.com/in/mohdsazidkhan",
  ],
  knowsAbout: ["React", "Next.js", "Frontend Development", "Full Stack Development"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta
          name="business-profile-verification"
          content="oSPDHpN_T-5i77e5Ig2QdpThmovXKvcbtxrJUNfzD1Y"
        />

      </head>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-RVJKXE6YQT"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){window.dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-RVJKXE6YQT');`}
        </Script>
      </body>
    </html>
  );
}
