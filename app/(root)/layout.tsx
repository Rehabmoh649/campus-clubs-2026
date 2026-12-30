
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Campus Clubs 2026",
    description: "Discover and join clubs across campus.",
};
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="flex min-h-screen flex-col bg-slate-50">
            {/* Header */}
            <header className="border-b border-slate-200 bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
                    <Link
                        href="/"
                        className="text-xl font-bold tracking-tight text-indigo-900"
                    >
                        Campus<span className="text-indigo-600">Clubs</span>
                    </Link>

                    <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
                        <Link href="/" className="transition hover:text-indigo-700">
                            Home
                        </Link>

                        <Link href="/clubs" className="transition hover:text-indigo-700">
                            Clubs
                        </Link>

                        <Link href="/login" className="transition hover:text-indigo-700">
                            Login
                        </Link>
                    </nav>
                </div>
            </header>

            {/* Page Content */}
            <div className="flex-1">
                {children}
            </div>

            {/* Footer */}
            <footer className="border-t border-slate-200 bg-white">
                <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                    <p>© 2026 Campus Clubs. All rights reserved.</p>
                    <p>University Student Council</p>
                </div>
            </footer>
        </div>
    );
}
