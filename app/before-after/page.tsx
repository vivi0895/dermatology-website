import Link from 'next/link';

export default function BeforeAfterPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="space-y-8 rounded-[2rem] bg-white p-10 shadow-2xl shadow-slate-200/60 ring-1 ring-slate-100">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Real transformations</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">Before & After</h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            See real skin transformations from treatments that combine medical expertise with cosmetic care.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-[2rem] bg-white p-10 shadow-xl shadow-slate-200/60">
            <div className="flex items-center gap-3 text-sky-700">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-lg font-semibold">01</span>
              <h2 className="text-3xl font-semibold text-slate-900">Acne Treatment Results</h2>
            </div>
            <p className="mt-4 text-slate-600">
              Acne revision with personalized therapy and thoughtful follow-up.
            </p>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-slate-50 p-6 shadow-sm">
                <p className="text-slate-800">Before: Persistent breakouts and scarring.</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-6 shadow-sm">
                <p className="text-slate-800">After: Clear, confident skin with ongoing maintenance.</p>
              </div>
            </div>
          </article>

          <article className="rounded-[2rem] bg-gradient-to-br from-slate-900 to-slate-800 p-10 text-white shadow-xl shadow-slate-900/40">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-lg font-semibold text-white">02</span>
              <h2 className="text-3xl font-semibold">Skin Glow Renewal</h2>
            </div>
            <p className="mt-4 text-slate-300">Skin glow reset after a professional facial and wellness plan.</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-white/10 p-6 shadow-sm backdrop-blur-xl">
                <p className="text-slate-200">Before: Dull, uneven tone from stress and environment.</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-6 shadow-sm backdrop-blur-xl">
                <p className="text-slate-200">After: Radiant, balanced skin with natural luminosity.</p>
              </div>
            </div>
          </article>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/home" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            Back to home
          </Link>
          <p className="max-w-xl text-sm text-slate-500">
            These results are from real patients with consistent care and follow-up.
          </p>
        </div>
      </section>
    </main>
  );
}