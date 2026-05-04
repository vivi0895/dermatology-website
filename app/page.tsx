import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="bg-slate-50 text-slate-900">
      
      {/* HERO SECTION */}
      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Healthy Skin Starts Here
        </h1>
        <p className="mt-6 text-slate-600 max-w-2xl mx-auto">
          Personalized dermatology and cosmetic treatments designed to give you
          clear, glowing, and confident skin.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/contact"
            className="rounded-full bg-slate-900 px-6 py-3 text-white font-semibold hover:bg-slate-800 transition"
          >
            Book Appointment
          </Link>

          <Link
            href="/about"
            className="rounded-full border border-slate-300 px-6 py-3 font-semibold hover:bg-slate-100 transition"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <h2 className="text-3xl font-semibold text-center">
          Skin Concerns We Treat
        </h2>

        <p className="mt-4 text-center text-slate-600 max-w-2xl mx-auto">
          We address a full range of skin needs, from acne to sensitivity and aging.
        </p>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Acne & Breakouts",
            "Uneven Tone & Texture",
            "Fine Lines & Aging",
            "Dryness & Sensitivity",
          ].map((item) => (
            <li
              key={item}
              className="rounded-3xl bg-white p-6 text-center shadow-sm border hover:shadow-md transition"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* BLOG SECTION */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h2 className="text-3xl font-semibold">Skin Care Tips</h2>
              <p className="mt-2 text-slate-600">
                Expert advice to maintain healthy and glowing skin.
              </p>
            </div>

            <Link
              href="/cosmetologist"
              className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition"
            >
              Browse Tips
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border p-6 hover:shadow-md transition">
              <h3 className="font-semibold text-lg">Daily Routine</h3>
              <p className="mt-2 text-slate-600">
                Simple skincare habits for long-term results.
              </p>
            </div>

            <div className="rounded-3xl border p-6 hover:shadow-md transition">
              <h3 className="font-semibold text-lg">Before Treatment</h3>
              <p className="mt-2 text-slate-600">
                How to prepare for your dermatology visit.
              </p>
            </div>

            <div className="rounded-3xl border p-6 hover:shadow-md transition">
              <h3 className="font-semibold text-lg">Aftercare</h3>
              <p className="mt-2 text-slate-600">
                Protect and maintain your treatment results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-slate-900 text-white py-16 text-center">
        <h2 className="text-3xl font-semibold">
          Ready to Transform Your Skin?
        </h2>
        <p className="mt-4 text-slate-300">
          Book a consultation and get a personalized treatment plan.
        </p>

        <Link
          href="/contact"
          className="mt-6 inline-block rounded-full bg-white text-slate-900 px-6 py-3 font-semibold hover:bg-slate-200 transition"
        >
          Book Now
        </Link>
      </section>
    </main>
  );
}