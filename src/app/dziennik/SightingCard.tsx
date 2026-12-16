import Image from 'next/image';
import { RarityBadge, rarityCardClassNames } from '@/components/RarityBadge';
import type { Sighting } from '@/lib/sightings/schemas';
import { cn, formatDate } from '@/lib/utils';

export function SightingCard({ sighting }: { sighting: Sighting }) {
    const { cloud, spottedOn, place, note } = sighting;

    return (
        <article
            aria-labelledby={`sighting-${sighting.id}`}
            className={cn(
                'flex h-full items-center gap-3 rounded-3xl border-2 p-3 lg:gap-6 lg:p-5',
                rarityCardClassNames[cloud.rarity],
            )}
        >
            <div className="flex w-26 shrink-0 flex-col items-center gap-2 text-center lg:w-32">
                <Image
                    src={cloud.imageUrl}
                    alt={cloud.name}
                    width={220}
                    height={235}
                    className="h-auto w-22 lg:w-28"
                />

                <div className="flex flex-col items-center gap-2">
                    <h2
                        id={`sighting-${sighting.id}`}
                        className="text-lg font-bold"
                    >
                        {cloud.name}
                    </h2>
                    <RarityBadge rarity={cloud.rarity} />
                </div>
            </div>

            <dl className="flex min-w-0 flex-1 flex-col gap-3">
                <div>
                    <dt className="text-sm font-bold text-on-surface-variant">
                        Data
                    </dt>
                    <dd>
                        <time dateTime={spottedOn}>
                            {formatDate(spottedOn)}
                        </time>
                    </dd>
                </div>

                <div>
                    <dt className="text-sm font-bold text-on-surface-variant">
                        Miejsce
                    </dt>
                    <dd className="wrap-anywhere">{place}</dd>
                </div>

                {note && (
                    <div>
                        <dt className="text-sm font-bold text-on-surface-variant">
                            Notatka
                        </dt>
                        <dd className="whitespace-pre-wrap wrap-anywhere">
                            {note}
                        </dd>
                    </div>
                )}
            </dl>
        </article>
    );
}
