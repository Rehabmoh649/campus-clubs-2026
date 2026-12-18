
import { notFound } from "next/navigation";
import { getClubBySlug } from "@/lib/clubs";

export default async function EventDetailPage({
    params,
}: {
    params: Promise<{ slug: string; eventId: string }>;
}) {
    const { slug, eventId } = await params;

    const club = getClubBySlug(slug);

    if (!club) {
        notFound();
    }

    const event = club.events.find((e) => e.id === eventId);

    if (!event) {
        notFound();
    }

    return (
        <section className="mx-auto max-w-7xl sm:px-2">
            <article className="mt-1 rounded-xl border border-slate-200 bg-white p-8 shadow-xs">
                <p className="text-xs font-semibold uppercase tracking-widest text-indigo-800">
                    {club.name} &middot; Official Event
                </p>

                <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                    {event.title}
                </h1>

                <p className="mt-2 text-sm font-medium text-slate-500">
                    Scheduled Date: {event.date}
                </p>

                <div className="mt-6 border-t border-slate-100 pt-6 leading-relaxed text-slate-700">
                    {event.description}
                </div>
            </article>
        </section>
    );
}
