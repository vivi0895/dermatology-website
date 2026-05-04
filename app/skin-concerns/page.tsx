import Link from 'next/link';

const concerns = [
  { title: 'Acne & Breakouts', description: 'Targeted treatments for all types of acne, from hormonal to environmental.' },
  { title: 'Uneven Tone & Texture', description: 'Smooth and even out skin for a polished, healthy appearance.' },
  { title: 'Fine Lines & Aging', description: 'Anti-aging solutions that restore youthfulness without over-treatment.' },
  { title: 'Dryness & Sensitivity', description: 'Gentle hydration and barrier repair for delicate skin.' },
  { title: 'Pigmentation Issues', description: 'Address sun spots, melasma, and other discoloration concerns.' },
  { title: 'Rosacea & Redness', description: 'Calm inflammation and reduce visible redness effectively.' },
];

export default function SkinConcernsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="space-y-8 rounded-[2rem] bg-white p-10 shadow-2xl shadow-slate-200/60 ring-1 ring-slate-100">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Comprehensive care</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">Skin Concerns</h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            We address a full range of skin needs, from acne to sensitivity and aging, with personalized treatment plans.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {concerns.map((concern) => (
            <article key={concern.title} className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-8 shadow-sm transition hover:-translate-y-1 hover:border-sky-200 hover:bg-white">
              <h2 className="text-2xl font-semibold text-slate-900">{concern.title}</h2>
              <p className="mt-4 text-slate-600">{concern.description}</p>
            </article>
          ))}
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/home" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            Back to home
          </Link>
          <p className="max-w-xl text-sm text-slate-500">
            Each concern is evaluated individually to create the most effective, safe treatment approach.
          </p>
        </div>
      </section>
    </main>
  );
}