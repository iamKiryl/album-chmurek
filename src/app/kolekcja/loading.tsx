import { CardGridSkeleton } from '@/components/CardGridSkeleton';

export default function CollectionLoading() {
    return (
        <div className="flex flex-col gap-6">
            <div className="h-10 w-48 rounded-full bg-surface-container-variant motion-safe:animate-pulse" />
            <div className="h-8 w-80 max-w-full rounded-full bg-surface-container-variant motion-safe:animate-pulse" />

            <CardGridSkeleton variant="collection" />
        </div>
    );
}
