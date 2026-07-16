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
  title: {
    default: "Vorenx Security",
    template: "%s | Vorenx Security",
  },

  description:
    "Engineering-driven cybersecurity company providing Web, API, Mobile, Network, Cloud Security Assessments and Compliance Readiness.",

  keywords: [
    "Cyber Security",
    "VAPT",
    "Web Security",
    "API Security",
    "Mobile Security",
    "Cloud Security",
    "Network Security",
    "ISO 27001",
    "SOC 2",
    "Penetration Testing",
  ],

  authors: [
    {
      name: "Vorenx Security",
    },
  ],

  creator: "Vorenx Security",

  metadataBase: new URL("https://vorenx.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
