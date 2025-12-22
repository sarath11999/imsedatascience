import "./globals.css";
import Link from "next/link";
import { lab } from "./content/lab";

export const metadata = {
  title: lab.labName,
  description: `${lab.labName} — ${lab.department}, ${lab.university}`,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900">
        <header className="border-b">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Link href="/" className="font-semibold">
              {lab.labName}
            </Link>

            <nav className="flex gap-5 text-sm">
              <Link href="/people" className="hover:underline">
                People
              </Link>
              <Link href="/research" className="hover:underline">
                Research
              </Link>
              <Link href="/publications" className="hover:underline">
                Publications
              </Link>
              <Link href="/achievements" className="hover:underline">
                Achievements & Awards
              </Link>
              <Link href="/join" className="hover:underline">
                Join
              </Link>
              <Link href="/contact" className="hover:underline">
                Contact
              </Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>

        <footer className="border-t">
          <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-slate-600">
            © {new Date().getFullYear()} {lab.labName} • {lab.university}
          </div>
        </footer>
      </body>
    </html>
  );
}
