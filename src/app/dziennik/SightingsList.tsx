import type { Weather } from '@/lib/clouds/schemas';
import { getSightings } from '@/lib/sightings/queries';
import { SightingCard } from './SightingCard';

export async function SightingsList({ weather }: { weather: Weather[] }) {
    const sightings = await getSightings({ weather });

    if (sightings.length === 0) {
        return (
            <p className="py-16 text-center text-on-surface-variant">
                {weather.length > 0
                    ? 'Nie znaleziono obserwacji dla wybranej pogody.'
                    : 'Nie ma jeszcze żadnych obserwacji.'}
            </p>
        );
    }

    return (
        <ul className="mx-auto grid w-full max-w-lg grid-cols-1 gap-4 md:max-w-5xl md:grid-cols-2">
            {sightings.map((sighting) => (
                <li key={sighting.id}>
                    <SightingCard sighting={sighting} />
                </li>
            ))}
        </ul>
    );
}
