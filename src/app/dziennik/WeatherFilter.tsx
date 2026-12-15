'use client';

import { useQueryStates } from 'nuqs';
import { Button } from '@/components/ui/button';
import { WEATHERS, weatherLabels, type Weather } from '@/lib/clouds/schemas';
import { journalSearchParams } from './search-params';

export function WeatherFilter() {
    const [{ pogoda }, setSearchParams] = useQueryStates(journalSearchParams, {
        shallow: false,
    });

    function toggleWeather(weather: Weather) {
        const selected = pogoda.includes(weather);

        const nextWeather = selected
            ? pogoda.filter((item) => item !== weather)
            : [...pogoda, weather];

        setSearchParams({ pogoda: nextWeather });
    }

    return (
        <fieldset className="flex flex-wrap items-center gap-2">
            <legend className="sr-only">Pogoda</legend>

            <Button
                size="sm"
                variant={pogoda.length === 0 ? 'primary' : 'outline'}
                aria-pressed={pogoda.length === 0}
                onClick={() => setSearchParams({ pogoda: null })}
            >
                Wszystkie
            </Button>

            {WEATHERS.map((weather) => {
                const selected = pogoda.includes(weather);

                return (
                    <Button
                        key={weather}
                        size="sm"
                        variant={selected ? 'primary' : 'outline'}
                        aria-pressed={selected}
                        onClick={() => toggleWeather(weather)}
                    >
                        {weatherLabels[weather]}
                    </Button>
                );
            })}
        </fieldset>
    );
}
