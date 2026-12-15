import type { Metadata } from 'next';
import { Suspense } from 'react';
import { CardGridSkeleton } from '@/components/CardGridSkeleton';
import { loadJournalSearchParams } from './search-params';
import { SightingsList } from './SightingsList';
import { WeatherFilter } from './WeatherFilter';
import { getClouds } from '@/lib/clouds/queries';
import { getRole } from '@/lib/session/role';
import { AddSightingDialog } from './AddSightingDialog';

export const metadata: Metadata = { title: 'Dziennik obserwacji' };

async function AddSighting() {
    const clouds = await getClouds({ rarity: null });

    return (
        <AddSightingDialog
            clouds={clouds.map(({ id, name }) => ({ id, name }))}
        />
    );
}

export default async function JournalPage({
    searchParams,
}: PageProps<'/dziennik'>) {
    const { pogoda } = await loadJournalSearchParams(searchParams);
    const role = await getRole();

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-bold">Dziennik obserwacji</h1>
                    <p className="text-on-surface-variant">
                        Zobacz, kiedy i gdzie udało się wypatrzeć chmurki.
                    </p>
                </div>

                {role === 'observer' && (
                    <Suspense
                        fallback={
                            <div className="h-10 w-48 rounded-full bg-surface-container-variant motion-safe:animate-pulse" />
                        }
                    >
                        <AddSighting />
                    </Suspense>
                )}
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
