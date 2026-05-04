import Link from 'next/link';

const services = [
  { title: 'Acne Assessment', description: 'Clinical evaluation and treatment options for acne.' },
  { title: 'Skin Cancer Screening', description: 'Early detection and referral for dermatologic oncology.' },
  { title: 'Eczema Management', description: 'Personalized care plans for chronic skin inflammation.' },
];

export default function DermatologistPage() {
  return (
    <main className="page-content mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="page-section space-y-8 rounded-[2rem] bg-white p-10 shadow-2xl shadow-slate-200/60 ring-1 ring-slate-100">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Medical skin care</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">Dermatologist Services</h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            Medical skin care designed for diagnosis, treatment, and long-term skin health.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="feature-card rounded-[1.75rem] border border-slate-200 bg-slate-50 p-8 shadow-sm transition hover:-translate-y-1 hover:border-sky-200 hover:bg-white">
              <h2 className="text-2xl font-semibold text-slate-900">{service.title}</h2>
              <p className="mt-4 text-slate-600">{service.description}</p>
            </article>
          ))}
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            Back to home
          </Link>
          <p className="max-w-xl text-sm text-slate-500">
            Learn more about our treatments, follow-up care, and skin health strategy designed to deliver calm, visible improvement.
          </p>
        </div>
      </section>
    </main>
  );
}
