import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Holiday Plans 2025",
  description: "Our holiday options for Feb/Mar 2025",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <nav className="border-b border-silver-dark/20 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <a href="/" className="text-xl font-bold text-gradient">
              Holiday Plans 2025
            </a>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
