import {
    createLoader,
    parseAsStringLiteral,
    parseAsNativeArrayOf,
} from 'nuqs/server';
import { WEATHERS } from '@/lib/clouds/schemas';

export const journalSearchParams = {
    pogoda: parseAsNativeArrayOf(parseAsStringLiteral(WEATHERS)),
};

export const loadJournalSearchParams = createLoader(journalSearchParams);
