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
  title: "Skill Gap Analyzer | Bridge Your Skill Gap",
  description: "AI-powered resume analyzer that identifies skill gaps and helps you land your dream job. Mapped to UN SDGs 4, 8, and 9.",
  keywords: ["resume", "skill gap", "job search", "career", "AI analyzer", "education", "employment"],
  authors: [{ name: "Hackathon Team" }],
  openGraph: {
    title: "Skill Gap Analyzer",
    description: "Bridge your skill gap and land your dream job",
    type: "website",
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
