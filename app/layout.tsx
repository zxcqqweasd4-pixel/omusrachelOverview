import type { Metadata } from "next";
import Link from "next/link";
import "../globals.css";

export const metadata: Metadata = {
  title: "Keicth Martin Alilin | Personal Site",
  description: "A personal site built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <nav className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-5xl items-center gap-6 px-6 py-4">
            <span className="mr-auto font-bold text-slate-900">
              Keicth Martin Alilin
            </span>
            <Link
              href="/"
              className="text-sm font-medium text-slate-600 transition hover:text-sky-700"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-slate-600 transition hover:text-sky-700"
            >
              About
            </Link>
            <Link
              href="/projects"
              className="text-sm font-medium text-slate-600 transition hover:text-sky-700"
            >
              Projects
            </Link>
          </div>
        </nav>
        {children}
        <footer className="mt-auto border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
          &copy; 2026 Keicth Martin Alilin
        </footer>
      </body>
    </html>
  );
}