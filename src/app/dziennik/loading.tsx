export default function JournalLoading() {
    return (
        <div className="flex flex-col gap-6" aria-busy>
            <span className="sr-only">Ładowanie dziennika obserwacji</span>

            <div className="flex flex-col gap-1">
                <div className="h-10 w-72 max-w-full rounded-full bg-surface-container-variant motion-safe:animate-pulse" />
                <div className="h-6 w-96 max-w-full rounded-full bg-surface-container-variant motion-safe:animate-pulse" />
            </div>

            <div className="mx-auto grid w-full max-w-lg grid-cols-1 gap-4 md:max-w-5xl md:grid-cols-2">
                {Array.from({ length: 6 }, (_, index) => (
                    <div
                        key={index}
                        className="h-48 rounded-3xl bg-surface-container-variant motion-safe:animate-pulse lg:h-56"
                    />
                ))}
            </div>
        </div>
    );
}
