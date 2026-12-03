import type { Metadata } from "next";
import { Inter, Calistoga } from "next/font/google";
import "./globals.css";
import { twMerge } from "tailwind-merge";
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const calistoga = Calistoga({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400"],
});
import Head from "next/head";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.virenderchauhan.in"),
  title: {
    default: "Virender Chauhan | Full-Stack Gen-AI Developer (React, Next.js, FastAPI)",
    template: "%s | Virender Chauhan",
  },
  description:
    "Virender Chauhan is a full-stack Gen-AI developer from Shimla building web apps, AI agents and internal tools with React, Next.js, FastAPI and LangGraph. Open to freelance projects and AI product engineering roles.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Virender Chauhan",
    title: "Virender Chauhan | Full-Stack Gen-AI Developer",
    description: "Web apps, AI agents and internal tools built with React, Next.js, FastAPI and LangGraph.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Virender Chauhan, Full-Stack Gen-AI Developer" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  robots: { index: true, follow: true },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Virender Chauhan",
  alternateName: ["Virendra Chauhan", "hey-virender"],
  url: "https://www.virenderchauhan.in",
  jobTitle: "Full-Stack Gen-AI Developer",
  email: "mailto:bikuchauhan786@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Shimla", addressRegion: "Himachal Pradesh", addressCountry: "IN" },
  sameAs: [
    "https://github.com/hey-virender",
    "https://www.linkedin.com/in/virender-chauhan-776bb7424/",
  ],
  knowsAbout: ["React", "Next.js", "FastAPI", "LangGraph", "Generative AI", "Full-stack development"],
};

// <script
//   type="application/ld+json"
//   dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
// />


// ===== 3. app/internal-tools-for-small-teams/page.tsx — add canonical + OG =====
export const internalToolsMetadata: Metadata = {
  // rename this to `metadata` inside that page file
  title: "Internal Tools for Small Teams | Simple Custom Web Apps",
  description:
    "I build simple internal web tools for small teams to replace Excel, WhatsApp, and manual tracking with a single, clear system.",
  alternates: { canonical: "/internal-tools-for-small-teams" },
  openGraph: {
    url: "/internal-tools-for-small-teams",
    title: "Internal Tools for Small Teams",
    description: "Replace Excel and WhatsApp tracking with one simple web app built for your team.",
  },
};




export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Head>
        <link rel="icon" href="/logo.svg" />
      </Head>
      <body
        className={twMerge(
          inter.variable,
          calistoga.variable,
          "bg-gray-900 text-white antialiased font-sans",
        )}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
