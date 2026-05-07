import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Shivprasad Bele | Frontend Engineer",
  description:
    "Frontend Engineer with 4 years of experience building scalable, high-performance web applications using React.js, Next.js, and TypeScript. Specialized in reusable component libraries, micro-frontend architectures, and schema-driven UI platforms for enterprise applications.",
  keywords: [
    "Frontend Engineer",
    "Frontend Development",
    "React",
    "Next.js",
    "TypeScript",
    "Micro-Frontend Architecture",
    "Schema-Driven UI",
    "Component Libraries",
    "Redux Toolkit",
    "React Query",
    "Performance Optimization",
    "Web Development",
    "Shivprasad Bele",
  ],
  authors: [{ name: "Shivprasad Bele" }],
  creator: "Shivprasad Bele",
  openGraph: {
    title: "Shivprasad Bele | Frontend Engineer",
    description:
      "Frontend engineer focused on scalable React platforms, micro-frontends, and schema-driven UI systems for enterprise applications.",
    siteName: "Shivprasad Bele - Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Shivprasad Bele | Frontend Engineer",
    description:
      "Frontend engineer focused on scalable React platforms, micro-frontends, and schema-driven UI systems for enterprise applications.",
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
