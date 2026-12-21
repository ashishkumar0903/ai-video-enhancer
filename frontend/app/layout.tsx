
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Video Enhancer",
  description: "AI-powered video restoration and upscaling",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
