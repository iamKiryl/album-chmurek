import type { Metadata } from 'next';
import { Suspense } from 'react';
import { CardGridSkeleton } from '@/components/CardGridSkeleton';
import { loadJournalSearchParams } from './search-params';
import { SightingsList } from './SightingsList';
import { WeatherFilter } from './WeatherFilter';

export const metadata: Metadata = { title: 'Dziennik obserwacji' };

export default async function JournalPage({
    searchParams,
}: PageProps<'/dziennik'>) {
    const { pogoda } = await loadJournalSearchParams(searchParams);

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold">Dziennik obserwacji</h1>
                <p className="text-on-surface-variant">
                    Wszystkie chmurki, które udało się wypatrzeć na niebie.
                </p>
            </div>

            <WeatherFilter />

            <Suspense
                key={pogoda.join(',')}
                fallback={<CardGridSkeleton variant="journal" />}
            >
                <SightingsList weather={pogoda} />
            </Suspense>
        </div>
    );
}
