import Link from 'next/link';

const testimonials = [
  {
    quote: "The care was gentle, professional, and the results were amazing. I finally feel confident in my skin.",
    author: "Sarah M.",
  },
  {
    quote: "I finally feel confident in my skin after a personalized treatment plan. The team was attentive and caring.",
    author: "Jennifer L.",
  },
  {
    quote: "Easy booking and attentive follow-up made all the difference. My skin has never looked better.",
    author: "Michael R.",
  },
  {
    quote: "From consultation to results, the entire process was smooth and effective. Highly recommend.",
    author: "Emma K.",
  },
  {
    quote: "The combination of medical and cosmetic care gave me the best results I've ever seen.",
    author: "David P.",
  },
  {
    quote: "Professional, knowledgeable, and genuinely caring about patient outcomes.",
    author: "Lisa T.",
  },
];

export default function TestimonialsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="space-y-8 rounded-[2rem] bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-10 text-white shadow-xl shadow-slate-900/30">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-400">Patient stories</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Testimonials</h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-300">
            What patients say about their experience and outcomes.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <blockquote key={index} className="rounded-3xl bg-white/10 p-6 shadow-sm backdrop-blur-xl">
              <p className="text-slate-200">"{testimonial.quote}"</p>
              <cite className="mt-4 block text-sm font-semibold text-sky-400">— {testimonial.author}</cite>
            </blockquote>
          ))}
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/home" className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
            Back to home
          </Link>
          <p className="max-w-xl text-sm text-slate-400">
            These testimonials reflect real patient experiences with our care.
          </p>
        </div>
      </section>
    </main>
  );
}