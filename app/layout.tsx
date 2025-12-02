import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SQL Mentor - Learn SQL from Beginner to Expert",
  description: "Master SQL through visual lessons, interactive practice, and AI-powered Q&A support",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
