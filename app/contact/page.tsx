import Link from 'next/link';

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="space-y-8 rounded-[2rem] bg-slate-900 p-10 text-white shadow-xl shadow-slate-900/40">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-400">Get in touch</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Contact & Book Appointment</h1>
          <p className="max-w-xl text-lg leading-8 text-slate-300">
            Get in touch for a consultation, treatment plan, or any skin questions.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <div className="rounded-3xl bg-slate-800/80 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-sky-400">Call us</p>
              <p className="text-xl font-semibold">+1 (555) 123-4567</p>
              <p className="text-sm text-slate-300">Available Monday-Friday, 9AM-6PM</p>
            </div>
            <div className="rounded-3xl bg-slate-800/80 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-sky-400">Email</p>
              <p className="text-xl font-semibold">hello@dermatologitic.com</p>
              <p className="text-sm text-slate-300">We respond within 24 hours</p>
            </div>
            <div className="rounded-3xl bg-slate-800/80 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-sky-400">Location</p>
              <p className="text-xl font-semibold">123 Skin Care Blvd</p>
              <p className="text-sm text-slate-300">Suite 100, Wellness City, CA 90210</p>
            </div>
          </div>

          <div className="rounded-3xl bg-slate-800/80 p-6">
            <h3 className="text-xl font-semibold mb-4">Book Your Consultation</h3>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-300">Name</label>
                <input
                  type="text"
                  id="name"
                  className="mt-1 block w-full rounded-md border-slate-600 bg-slate-700 px-3 py-2 text-white placeholder-slate-400 focus:border-sky-500 focus:outline-none focus:ring-sky-500"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300">Email</label>
                <input
                  type="email"
                  id="email"
                  className="mt-1 block w-full rounded-md border-slate-600 bg-slate-700 px-3 py-2 text-white placeholder-slate-400 focus:border-sky-500 focus:outline-none focus:ring-sky-500"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-300">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  className="mt-1 block w-full rounded-md border-slate-600 bg-slate-700 px-3 py-2 text-white placeholder-slate-400 focus:border-sky-500 focus:outline-none focus:ring-sky-500"
                  placeholder="(555) 123-4567"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  className="mt-1 block w-full rounded-md border-slate-600 bg-slate-700 px-3 py-2 text-white placeholder-slate-400 focus:border-sky-500 focus:outline-none focus:ring-sky-500"
                  placeholder="Tell us about your skin concerns..."
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-700"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/home" className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
            Back to home
          </Link>
          <p className="max-w-xl text-sm text-slate-400">
            We look forward to helping you achieve your skin care goals.
          </p>
        </div>
      </section>
    </main>
  );
}