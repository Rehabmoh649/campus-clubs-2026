
import Link from "next/link";
import { CLUBS } from "@/lib/clubs";

export default function ClubsListPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Page Banner */}
      <section className="bg-indigo-950">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
            University Student Council
          </p>

          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Explore Our Clubs
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-indigo-100">
                Discover communities, develop your interests, and connect
                with students who share your passion.
              </p>
            </div>

            <div className="rounded-xl border border-indigo-700 bg-indigo-900/60 px-5 py-4">
              <p className="text-3xl font-bold text-white">{CLUBS.length}</p>
              <p className="mt-1 text-xs font-medium text-indigo-200">
                University Clubs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clubs Grid */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-700">
            Find Your Community
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            All Student Organizations
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Select a club to explore its activities, events, and members.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CLUBS.map((club, index) => (
            <Link
              key={club.slug}
              href={`/clubs/${club.slug}`}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-lg font-bold text-indigo-700 transition group-hover:bg-indigo-700 group-hover:text-white">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  Student Club
                </span>
              </div>

              <h3 className="mt-6 text-xl font-bold text-slate-900 transition group-hover:text-indigo-800">
                {club.name}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                {club.about}
              </p>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                  <span>{club.members.length} Members</span>
                  <span>{club.events.length} Events</span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm font-semibold text-indigo-700">
                    Explore Club
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-lg text-indigo-600 transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>


    </main>
  );
}
