import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dermatologitic',
  description: 'Dermatology and cosmetology care platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="site-body min-h-screen bg-slate-50 text-slate-900">
        <header className="site-header sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xl shadow-sm shadow-slate-200/40">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
            <Link href="/" className="site-brand text-lg font-semibold tracking-tight text-slate-900">
            Skin Aura
            </Link>
            <nav className="site-nav flex flex-wrap items-center gap-2 text-sm text-slate-700 sm:gap-4">
              <Link href="/home" className="nav-link rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900">
                Home
              </Link>
              <Link href="/dermatologist" className="nav-link rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900">
               Dermatologist
              </Link>
               <Link href="/about" className="nav-link rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900">
                About Doctor
              </Link>
              <Link href="/cosmetologist" className="nav-link rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900">
                Treatments
              </Link>
              <Link href="/before-after" className="nav-link rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900">
                Before & After
              </Link>
              <Link href="/skin-concerns" className="nav-link rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900">
                Skin Concerns
              </Link>
              <Link href="/blog" className="nav-link rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900">
                Blog / Tips
              </Link>
              <Link href="/testimonials" className="nav-link rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900">
                Testimonials
              </Link>
              <Link href="/contact" className="nav-link rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900">
                Contact
              </Link>
            </nav>
            <Link
              href="/contact"
              className="btn-primary ml-auto rounded-full bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              Book Appointment
            </Link>
          </div>
        </header>
        <main className="site-main py-8">{children}</main>
      </body>
    </html>
  );
}
