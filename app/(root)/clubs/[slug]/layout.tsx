
import { notFound } from "next/navigation";
import { CLUBS } from "@/lib/clubs";
import ClubTabsNav from "@/components/ClubTabsNav";

export default async function ClubDetailLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const club = CLUBS.find((c) => c.slug === slug);

    if (!club) {
        notFound();
    }

    return (
        <section className="w-full px-4 py-10 sm:px-6 lg:px-8">

            {/* Sticky Club Header and Tabs */}
            <div className="sticky top-0 z-30 shadow-md">

                {/* Club Banner */}
                <div className="w-full rounded-t-xl border border-slate-800 bg-slate-900 px-6 py-8 text-white sm:px-10 sm:py-10">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                                {club.name}
                            </h1>
                        </div>

                        <div className="flex items-center gap-3 text-xs font-medium text-slate-300">
                            <span className="rounded-md border border-slate-700 bg-slate-800/80 px-3 py-1.5">
                                {club.members.length} Active {club.members.length === 1 ? "Member" : "Members"}
                            </span>

                            <span className="rounded-md border border-slate-700 bg-slate-800/80 px-3 py-1.5">
                                {club.events.length} {club.events.length === 1 ? "Event" : "Events"}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Tabs Navigation */}
                <ClubTabsNav
                    slug={club.slug}
                    eventsCount={club.events.length}
                    membersCount={club.members.length}
                />
            </div>

            {/* Tab Content */}
            <div className="w-full rounded-b-xl border-x border-b border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                {children}
            </div>

        </section>
    );

}