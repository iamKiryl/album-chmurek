import { z } from 'zod';
import { raritySchema, weatherSchema } from '@/lib/clouds/schemas';

const sightingCloudSchema = z
    .object({
        id: z.string(),
        name: z.string(),
        rarity: raritySchema,
        weather: weatherSchema,
        image_url: z.string(),
    })
    .transform(({ image_url, ...cloud }) => ({
        ...cloud,
        imageUrl: image_url,
    }));

export const sightingSchema = z
    .object({
        id: z.number().int(),
        cloud: sightingCloudSchema,
        spotted_on: z.iso.date(),
        place: z.string(),
        note: z.string().nullable(),
        created_at: z.iso.datetime(),
    })
    .transform(({ spotted_on, created_at, ...sighting }) => ({
        ...sighting,
        spottedOn: spotted_on,
        createdAt: created_at,
    }));

export type Sighting = z.infer<typeof sightingSchema>;

export const sightingFormSchema = z.object({
    cloudId: z.string().min(1, 'Wybierz chmurkę.'),
    spottedOn: z.iso
        .date('Wybierz poprawną datę.')
        .refine(
            (date) => date <= new Date().toLocaleDateString('sv-SE'),
            'Data obserwacji nie może być z przyszłości.',
        ),
    place: z
        .string()
        .trim()
        .min(1, 'Podaj miejsce obserwacji.')
        .max(80, 'Miejsce może mieć maksymalnie 80 znaków.'),
    note: z
        .string()
        .trim()
        .max(500, 'Notatka może mieć maksymalnie 500 znaków.')
        .optional(),
});

export type SightingFormValues = z.infer<typeof sightingFormSchema>;

export const sightingValidationErrorSchema = z.object({
    detail: z
        .array(
            z.object({
                type: z.enum([
                    'missing',
                    'unknown_cloud',
                    'date_parsing',
                    'date_in_future',
                    'string_too_long',
                    'already_spotted',
                ]),
                loc: z.tuple([
                    z.literal('body'),
                    z.enum(['cloud_id', 'spotted_on', 'place', 'note']),
                ]),
                msg: z.string(),
            }),
        )
        .min(1),
});
