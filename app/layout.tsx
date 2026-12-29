import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Unbinder — Explore your 3D assets",
  description: "Unbinder is a desktop asset explorer for organizing, inspecting, and working with 3D assets.",
  applicationName: "Unbinder",
  metadataBase: new URL("https://unbinder-website.vercel.app"),
  openGraph: {
    title: "Unbinder",
    description: "Your 3D assets. Organized.",
    url: "https://unbinder-website.vercel.app",
    siteName: "Unbinder",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
