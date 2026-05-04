import Link from 'next/link';

const highlights = [
  { title: 'Acne Care', subtitle: 'Precision treatment plans for lasting results.' },
  { title: 'Skin Rejuvenation', subtitle: 'Beauty therapies for glow and firmness.' },
  { title: 'Anti-Aging', subtitle: 'Safe, effective approaches for youthful skin.' },
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <section
        id="home"
        className="overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-slate-100 via-white to-sky-50 p-8 shadow-2xl shadow-slate-300/40 sm:p-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-sky-100 px-4 py-1 text-sm font-semibold text-sky-700 ring-1 ring-sky-200">
              Trusted medical and cosmetic skin care
            </span>
            <h1 className="mt-8 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Dermatology care that feels modern, calm, and personalized.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              From clinical diagnosis to beauty treatments, we provide thoughtful skin care plans that help you look and feel your best.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-sky-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-700"
              >
                Book Appointment
              </Link>
              <Link
                href="/dermatologist"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
              >
                About Doctor
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <article key={item.title} className="rounded-[1.75rem] border border-slate-200 bg-white/90 p-6 shadow-sm shadow-slate-200/50 transition hover:-translate-y-1 hover:shadow-lg">
                <h2 className="text-xl font-semibold text-slate-900">{item.title}</h2>
                <p className="mt-3 text-slate-600">{item.subtitle}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}