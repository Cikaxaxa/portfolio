import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Applies the saved (or system) theme before first paint — no flash of wrong theme.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d)}catch(e){}})();`;

const personJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Asyraf Arif",
  jobTitle: "Full Stack Programmer",
  description:
    "Full stack programmer focused on mobile and web development, building cross-platform apps with Flutter and Django.",
  email: "mailto:asyrafarifazhar98@gmail.com",
  telephone: "+601128935593",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Batu Caves",
    addressRegion: "Selangor",
    addressCountry: "MY",
  },
  knowsAbout: [
    "Flutter",
    "Dart",
    "Django",
    "Python",
    "SQL",
    "SQL Server",
    "PostgreSQL",
    "ArcGIS",
    "Mobile Development",
    "Web Development",
  ],
});

export const metadata: Metadata = {
  title: "Asyraf Arif — Full Stack Programmer",
  description:
    "Portfolio of Asyraf Arif, a full stack programmer from Malaysia building cross-platform apps with Flutter and Django for Web, Android and iOS.",
  keywords: [
    "Asyraf Arif",
    "Full Stack Programmer",
    "Flutter Developer",
    "Django Developer",
    "Mobile Developer Malaysia",
    "Portfolio",
  ],
  authors: [{ name: "Asyraf Arif" }],
  creator: "Asyraf Arif",
  openGraph: {
    title: "Asyraf Arif — Full Stack Programmer",
    description:
      "Cross-platform apps with Flutter and Django — shipped to Web, Android and iOS.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Asyraf Arif — Full Stack Programmer",
    description:
      "Cross-platform apps with Flutter and Django — shipped to Web, Android and iOS.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: personJsonLd }}
        />
      </body>
    </html>
  );
}

