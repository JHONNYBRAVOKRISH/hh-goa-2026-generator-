import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HH Goa 2026 — ID Card Generator & Photo Frame",
  description: "The identity layer for HH Goa 2026. Turn your name and stack into a verifiable builder class. Generate your frame, claim your spot, and join the network.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-black text-white selection:bg-white selection:text-black font-sans">
        {children}
      </body>
    </html>
  );
}
