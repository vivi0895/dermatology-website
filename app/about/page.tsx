import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="bg-slate-50 text-slate-900">
      {/* HERO */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm uppercase tracking-widest text-sky-500">
              About Us
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight">
              Personalized Skin & Aesthetic Care You Can Trust
            </h1>
            <p className="mt-6 text-slate-600">
              We combine advanced dermatology with a personalized approach to
              help you achieve healthy, radiant skin. From acne treatments to
              anti-aging solutions, every plan is tailored to your unique needs.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-block rounded-full bg-slate-900 px-6 py-3 text-white font-semibold hover:bg-slate-800 transition"
            >
              Book Appointment
            </Link>
          </div>

          <div className="rounded-3xl bg-slate-200 h-[350px] flex items-center justify-center">
            <span className="text-slate-500">Doctor Image</span>
          </div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-semibold text-center">
            Our Expertise
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Acne & Scar Treatment",
              "Laser & Skin Rejuvenation",
              "Anti-Aging Solutions",
              "Pigmentation & Skin Brightening",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border bg-slate-50 p-6 text-center hover:shadow-md transition"
              >
                <p className="font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="rounded-3xl bg-slate-900 text-white p-8">
            <h3 className="text-2xl font-semibold">Our Mission</h3>
            <p className="mt-4 text-slate-300">
              To provide safe, effective, and scientifically backed skin
              treatments that enhance natural beauty and boost confidence.
            </p>
          </div>

          <div className="rounded-3xl bg-slate-100 p-8">
            <h3 className="text-2xl font-semibold">Our Approach</h3>
            <p className="mt-4 text-slate-600">
              We believe every skin is unique. Our treatments are customized
              after thorough consultation, ensuring optimal results with minimal
              downtime.
            </p>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-semibold text-center">
            Why Choose Us
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border p-6">
              <h4 className="font-semibold text-lg">
                Experienced Specialist
              </h4>
              <p className="mt-3 text-slate-600">
                Treatments handled by certified and experienced professionals.
              </p>
            </div>

            <div className="rounded-3xl border p-6">
              <h4 className="font-semibold text-lg">
                Advanced Technology
              </h4>
              <p className="mt-3 text-slate-600">
                We use modern equipment for safe and effective procedures.
              </p>
            </div>

            <div className="rounded-3xl border p-6">
              <h4 className="font-semibold text-lg">
                Personalized Care
              </h4>
              <p className="mt-3 text-slate-600">
                Every treatment plan is tailored specifically for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 text-white py-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-semibold">
            Ready to Transform Your Skin?
          </h2>
          <p className="mt-4 text-slate-300">
            Book a consultation today and take the first step toward healthy,
            glowing skin.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-white text-slate-900 px-6 py-3 font-semibold hover:bg-slate-200 transition"
          >
            Book Now
          </Link>
        </div>
      </section>
    </main>
  );
}