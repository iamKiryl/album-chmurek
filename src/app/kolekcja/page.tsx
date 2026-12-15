import type { Metadata } from 'next';
import { Suspense } from 'react';
import { CardGridSkeleton } from '@/components/CardGridSkeleton';
import { CloudList } from './CloudList';
import { RarityFilter } from './RarityFilter';
import { loadCollectionSearchParams } from './search-params';

export const metadata: Metadata = { title: 'Kolekcja' };

export default async function CollectionPage({
    searchParams,
}: PageProps<'/kolekcja'>) {
    const { rzadkosc } = await loadCollectionSearchParams(searchParams);

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold">Kolekcja</h1>
                <p className="text-on-surface-variant">
                    Wszystkie chmurki, które można wypatrzeć na niebie.
                </p>
            </div>

            <RarityFilter />

            <Suspense
                key={rzadkosc ?? 'all'}
                fallback={<CardGridSkeleton variant="collection" />}
            >
                <CloudList rarity={rzadkosc} />
            </Suspense>
        </div>
    );
}
