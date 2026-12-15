import { CardGridSkeleton } from '@/components/CardGridSkeleton';

export default function JournalLoading() {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
                <div className="h-10 w-72 max-w-full rounded-full bg-surface-container-variant motion-safe:animate-pulse" />
                <div className="h-6 w-96 max-w-full rounded-full bg-surface-container-variant motion-safe:animate-pulse" />
            </div>

            <div className="h-8 w-80 max-w-full rounded-full bg-surface-container-variant motion-safe:animate-pulse" />

            <CardGridSkeleton variant="journal" />
        </div>
    );
}
