
import Link from "next/link";

const benefits = [
  {
    number: "01",
    title: "Connect",
    description:
      "Meet new people and build friendships with students who share your interests.",
  },
  {
    number: "02",
    title: "Learn",
    description:
      "Develop new skills, discover your talents, and gain valuable experiences.",
  },
  {
    number: "03",
    title: "Participate",
    description:
      "Take part in campus activities, workshops, and exciting student events.",
  },
];

export default function Home() {
  return (
    <main className="flex-1 bg-slate-50">
      {/* Hero Section */}
      <section className="bg-indigo-950">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-28 lg:py-32">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
              University Student Council
            </p>

            <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
              Discover Your Community.
              <span className="mt-2 block text-indigo-300">
                Find Your Club.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-indigo-100 sm:text-lg">
              Connect with students who share your interests, explore new
              experiences, and become part of our university community.
            </p>

            <Link
              href="/clubs"
              className="mt-9 inline-flex items-center gap-3 rounded-lg bg-white px-7 py-4 text-sm font-semibold text-indigo-950 transition hover:bg-indigo-100"
            >
              Explore All Clubs
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-700">
            More Than Just Clubs
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Make Your University Experience Count
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            University life is about more than lectures. Discover
            opportunities to grow, connect, and make lasting memories.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {benefits.map((benefit) => (
            <article
              key={benefit.number}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-700">
                {benefit.number}
              </span>

              <h3 className="mt-6 text-xl font-bold text-slate-900">
                {benefit.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="mx-auto max-w-7xl px-6 pb-20 sm:pb-24">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-indigo-950 px-8 py-10 sm:flex-row sm:items-center sm:px-12 sm:py-12">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Ready to Get Involved?
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-indigo-200">
              Find the right community for your interests and start
              your campus journey today.
            </p>
          </div>

          <Link
            href="/clubs"
            className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-indigo-950 transition hover:bg-indigo-100"
          >
            Discover Clubs
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
