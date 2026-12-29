export default function EventNotFound() {
    return (
        <div className="space-y-2 py-12 text-center">
            <h2 className="text-xl font-bold text-slate-900">Event not found</h2>
            <p className="text-slate-600">
                This event doesn't exist or may have been removed.
            </p>
        </div>
    );
}