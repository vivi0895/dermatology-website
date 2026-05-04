import Link from 'next/link';

const offerings = [
  { title: 'Facial Rejuvenation', description: 'Customized facial treatments for brighter, smoother skin.' },
  { title: 'Makeup Consulting', description: 'Professional advice for everyday beauty and special events.' },
  { title: 'Skin Nutrition', description: 'Recommendations for cosmetics and wellness that support healthy skin.' },
];

export default function CosmetologistPage() {
  return (
    <main className="page-content mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="page-section space-y-8 rounded-[2rem] bg-white p-10 shadow-2xl shadow-slate-200/60 ring-1 ring-slate-100">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Beauty and wellness</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">Cosmetologist Features</h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            Beauty and wellness services focused on appearance, confidence, and skin glow.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {offerings.map((item) => (
            <article key={item.title} className="feature-card rounded-[1.75rem] border border-slate-200 bg-slate-50 p-8 shadow-sm transition hover:-translate-y-1 hover:border-sky-200 hover:bg-white">
              <h2 className="text-2xl font-semibold text-slate-900">{item.title}</h2>
              <p className="mt-4 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            Back to home
          </Link>
          <p className="max-w-xl text-sm text-slate-500">
            Explore services that blend cosmetic skill with clinical care to help your skin glow safely.
          </p>
        </div>
      </section>
    </main>
  );
}
