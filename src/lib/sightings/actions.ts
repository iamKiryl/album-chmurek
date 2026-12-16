'use server';

import { revalidatePath } from 'next/cache';
import { api, ApiError } from '@/lib/api';
import { getRole } from '@/lib/session/role';
import {
    sightingFormSchema,
    sightingValidationErrorSchema,
    sightingSchema,
    type SightingFormValues,
} from './schemas';

type FieldName = keyof SightingFormValues;

type FieldErrors = Partial<Record<FieldName, string>>;

type ActionResult =
    | { ok: true }
    | {
          ok: false;
          fieldErrors?: FieldErrors;
          message?: string;
      };

const fieldNames = {
    cloud_id: 'cloudId',
    spotted_on: 'spottedOn',
    place: 'place',
    note: 'note',
} as const satisfies Record<string, FieldName>;

const errorMessages = {
    missing: 'To pole jest wymagane.',
    unknown_cloud: 'Wybrana chmurka nie istnieje.',
    date_parsing: 'Wybierz poprawną datę.',
    date_in_future: 'Data obserwacji nie może być z przyszłości.',
    string_too_long: 'Podany tekst jest zbyt długi.',
    already_spotted: 'Ta chmurka została już zaobserwowana tego dnia.',
};

export async function createSighting(
    values: SightingFormValues,
): Promise<ActionResult> {
    const role = await getRole();

    if (role !== 'observer') {
        return {
            ok: false,
            message: 'Tylko obserwator może dodawać obserwacje.',
        };
    }

    const result = sightingFormSchema.safeParse(values);

    if (!result.success) {
        const fieldErrors: FieldErrors = {};

        for (const field of sightingFormSchema.keyof().options) {
            const message = result.error.issues.find(
                (issue) => issue.path[0] === field,
            )?.message;

            if (message) {
                fieldErrors[field] = message;
            }
        }

        return { ok: false, fieldErrors };
    }

    const { cloudId, spottedOn, place, note } = result.data;

    try {
        const body = await api.post('/sightings', {
            cloud_id: cloudId,
            spotted_on: spottedOn,
            place,
            note,
        });

        sightingSchema.parse(body);
    } catch (error) {
        if (error instanceof ApiError && error.status === 422) {
            const validation = sightingValidationErrorSchema.safeParse(
                error.body,
            );

            if (validation.success) {
                const fieldErrors: FieldErrors = {};

                for (const issue of validation.data.detail) {
                    const field = fieldNames[issue.loc[1]];
                    fieldErrors[field] = errorMessages[issue.type];
                }

                return { ok: false, fieldErrors };
            }
        }

        return {
            ok: false,
            message: 'Nie udało się zapisać obserwacji. Spróbuj ponownie.',
        };
    }

    revalidatePath('/dziennik');

    return { ok: true };
}
