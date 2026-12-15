import { CloudCard } from '@/components/CloudCard';
import { getClouds } from '@/lib/clouds/queries';
import type { Rarity } from '@/lib/clouds/schemas';

export async function CloudList({ rarity }: { rarity: Rarity | null }) {
    const clouds = await getClouds({ rarity });

    return (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {clouds.map((cloud) => (
                <li key={cloud.id}>
                    <CloudCard cloud={cloud} />
                </li>
            ))}
        </ul>
    );
}
