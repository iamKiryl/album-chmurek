import type { Metadata } from 'next';
import { getSightings } from '@/lib/sightings/queries';
import { SightingCard } from './SightingCard';

export const metadata: Metadata = { title: 'Dziennik obserwacji' };

export default async function JournalPage() {
    const sightings = await getSightings();

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold">Dziennik obserwacji</h1>
                <p className="text-on-surface-variant">
                    Wszystkie chmurki, które udało się wypatrzeć na niebie.
                </p>
            </div>

            {sightings.length === 0 ? (
                <p className="py-16 text-center text-on-surface-variant">
                    Nie ma jeszcze żadnych obserwacji.
                </p>
            ) : (
                <ul className="mx-auto grid w-full max-w-lg grid-cols-1 gap-4 md:max-w-5xl md:grid-cols-2">
                    {sightings.map((sighting) => (
                        <li key={sighting.id}>
                            <SightingCard sighting={sighting} />
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
