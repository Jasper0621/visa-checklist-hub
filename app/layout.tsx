import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Visa Checklist Hub",
  description:
    "Open source visa information and client checklist preparation website.",
};

const navigation = [
  { href: "/", label: "Home" },
  { href: "/guides", label: "Guides" },
  { href: "/checklist", label: "Checklist" },
  { href: "/faq", label: "FAQ" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-950">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <Link href="/" className="text-lg font-semibold tracking-tight text-slate-950">
              Visa Checklist Hub
            </Link>
            <nav aria-label="Primary navigation" className="flex flex-wrap gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-slate-600 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <p>Open source visa preparation content. Verify official requirements before submission.</p>
            <div className="flex gap-4">
              <Link href="/privacy" className="font-medium hover:text-slate-950">
                Privacy
              </Link>
              <Link href="/disclaimer" className="font-medium hover:text-slate-950">
                Disclaimer
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
