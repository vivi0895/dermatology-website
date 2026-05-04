import Link from 'next/link';

const tips = [
  { title: 'Daily Skin Routines', description: 'Build a simple, effective routine for healthy skin every day.' },
  { title: 'Treatment Preparation', description: 'Know what to expect before your appointment.' },
  { title: 'Aftercare Advice', description: 'Protect your results with the right follow-up care.' },
  { title: 'Skincare Myths Debunked', description: 'Separate fact from fiction in skin care.' },
  { title: 'Seasonal Skin Care', description: 'Adjust your routine for different weather and seasons.' },
  { title: 'Nutrition for Skin Health', description: 'Foods and supplements that support glowing skin.' },
];

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="space-y-8 rounded-[2rem] bg-white p-10 shadow-2xl shadow-slate-200/60 ring-1 ring-slate-100">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Helpful guidance</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">Blog / Tips</h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            Helpful guidance on skin routines, treatment preparation, and post-care.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {tips.map((tip) => (
            <article key={tip.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <h3 className="text-xl font-semibold text-slate-900">{tip.title}</h3>
              <p className="mt-3 text-slate-600">{tip.description}</p>
            </article>
          ))}
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="max-w-xl text-sm text-slate-500">
              Stay informed with our latest tips and insights for better skin care.
            </p>
          </div>
          <Link href="/home" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}