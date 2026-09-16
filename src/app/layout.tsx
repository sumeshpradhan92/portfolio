import type { Metadata } from "next";
import { Silkscreen, Caveat, Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "./components/ThemeProvider";
import "./globals.css";

const silkscreen = Silkscreen({
  weight: ["400", "700"],
  variable: "--font-pixel",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-handwritten",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sumeshbuilds.me"),
  title: {
    default: "Sumesh — Web Designer & AI Automation Developer",
    template: "%s | Sumesh",
  },
  description:
    "Portfolio of Sumesh — a web designer and AI automation developer from Odisha building fast websites, AI workflows with n8n and Make, and full-stack SaaS products like SpamPilot.",
  keywords: [
    "Web Designer",
    "AI Automation Developer",
    "n8n",
    "Make",
    "Full-Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "SaaS",
    "SpamPilot",
    "Email Deliverability",
    "Web Design Portfolio",
    "Odisha",
  ],
  authors: [{ name: "Sumesh", url: "https://sumeshbuilds.me" }],
  creator: "Sumesh",
  publisher: "Sumesh",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Sumesh — Web Designer & AI Automation Developer",
    description: "I build fast websites, AI automations, and full-stack products.",
    url: "https://sumeshbuilds.me",
    siteName: "Sumesh Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sumesh — Web Designer & AI Automation Developer",
    description: "I build fast websites, AI automations, and full-stack products.",
    creator: "@sumeshbuilds",
  },
  alternates: {
    canonical: "https://sumeshbuilds.me",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sumesh",
    jobTitle: "Web Designer & AI Automation Developer",
    url: "https://sumeshbuilds.me",
    sameAs: [
      "https://github.com/sumeshbuilds",
      "https://www.linkedin.com/in/sumesh-pradhan/",
      "https://x.com/sumeshbuilds",
      "https://www.instagram.com/sumesh.builds/",
    ],
    knowsAbout: [
      "Web Design",
      "AI Automation",
      "n8n",
      "Make",
      "Full-Stack Development",
      "Next.js",
      "React",
      "TypeScript",
      "SaaS",
      "Email Deliverability",
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${silkscreen.variable} ${caveat.variable} ${plusJakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans selection:bg-[#FFE566] selection:text-black">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
