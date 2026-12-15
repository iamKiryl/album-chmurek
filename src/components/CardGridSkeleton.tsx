import { cn } from '@/lib/utils';

const variants = {
    collection: {
        count: 8,
        grid: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
        card: 'h-56',
        label: 'Ładowanie kolekcji',
    },
    journal: {
        count: 6,
        grid: 'mx-auto w-full max-w-lg grid-cols-1 md:max-w-5xl md:grid-cols-2',
        card: 'h-48 lg:h-56',
        label: 'Ładowanie obserwacji',
    },
} as const;

export function CardGridSkeleton({
    variant,
}: {
    variant: keyof typeof variants;
}) {
    const { count, grid, card, label } = variants[variant];

    return (
        <div className={cn('grid gap-4', grid)} aria-busy>
            <span className="sr-only">{label}</span>

            {Array.from({ length: count }, (_, index) => (
                <div
                    key={index}
                    className={cn(
                        'rounded-3xl bg-surface-container-variant motion-safe:animate-pulse',
                        card,
                    )}
                />
            ))}
        </div>
    );
}
