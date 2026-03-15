import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Digitory — Restaurant Operating System",
  description:
    "Digitory partners with restaurants to simplify operations, remove chaos, and give owners complete control — through a unified operating system built for modern hospitality.",
  keywords: [
    "restaurant operations",
    "restaurant management",
    "kitchen display system",
    "inventory control",
    "restaurant technology",
    "Digitory",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
