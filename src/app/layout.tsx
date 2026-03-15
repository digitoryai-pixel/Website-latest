import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Digitory — The Operating System for Modern Restaurants",
  description:
    "Digitory gives restaurant owners complete operational control. One unified system for orders, kitchen, inventory, and real-time insights — so you can focus on what matters.",
  keywords: [
    "restaurant operations",
    "restaurant management system",
    "kitchen display system",
    "inventory control",
    "restaurant technology",
    "Digitory",
    "restaurant operating system",
  ],
  openGraph: {
    title: "Digitory — The Operating System for Modern Restaurants",
    description:
      "Complete operational control for restaurant owners. Orders, kitchen, inventory, and insights — unified.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {/* Film grain texture for premium feel */}
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
