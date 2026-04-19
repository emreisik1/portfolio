import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ParticleBackground from "./components/ParticleBackground";
import ProgressBar from "./components/ProgressBar";
import NavPill from "./components/NavPill";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Emre Işık — Portfolio",
  description:
    "Personal portfolio of Emre Işık: software projects, writing, and ways to get in touch.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="relative min-h-screen text-foreground antialiased">
        <ParticleBackground />
        <ProgressBar />
        <NavPill />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
