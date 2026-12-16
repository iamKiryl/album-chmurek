'use client';

import { useState, useEffect } from 'react';
import { ChevronDownIcon, PlusIcon } from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { Cloud } from '@/lib/clouds/schemas';
import {
    sightingFormSchema,
    type SightingFormValues,
} from '@/lib/sightings/schemas';
import { createSighting } from '@/lib/sightings/actions';

type FieldErrorProps = {
    id: string;
    message?: string;
};

function FieldError({ id, message }: FieldErrorProps) {
    if (!message) return null;

    return (
        <p id={id} className="text-sm text-error">
            {message}
        </p>
    );
}

type AddSightingDialogProps = {
    clouds: Pick<Cloud, 'id' | 'name'>[];
};

export function AddSightingDialog({ clouds }: AddSightingDialogProps) {
    const [open, setOpen] = useState(false);
    const {
        register,
        handleSubmit,
        reset,
        setError,
        setFocus,
        formState: { errors, isSubmitting },
    } = useForm<SightingFormValues>({
        resolver: zodResolver(sightingFormSchema),
        defaultValues: {
            cloudId: '',
            spottedOn: '',
            place: '',
            note: '',
        },
    });

    useEffect(() => {
        if (isSubmitting) return;

        const field = sightingFormSchema
            .keyof()
            .options.find((name) => errors[name]?.type === 'server');

        if (field) {
            setFocus(field);
        }
    }, [errors, isSubmitting, setFocus]);

    async function onSubmit(values: SightingFormValues) {
        try {
            const result = await createSighting(values);
            if (result.ok) {
                reset();
                setOpen(false);
                return;
            }

            if (result.fieldErrors) {
                for (const field of sightingFormSchema.keyof().options) {
                    const message = result.fieldErrors[field];

                    if (message) {
                        setError(field, { type: 'server', message });
                    }
                }
            }

            if (result.message) {
                setError('root', {
                    type: 'server',
                    message: result.message,
                });
            }
        } catch {
            setError('root', {
                type: 'server',
                message: 'Nie udało się połączyć z serwerem. Spróbuj ponownie.',
            });
        }
    }

    const fieldClassName = 'rounded-xl border text-base';
    return (
        <Dialog
            open={open}
            onOpenChange={(open) => {
                if (isSubmitting) return;
                setOpen(open);
                if (!open) reset();
            }}
        >
            <DialogTrigger asChild>
                <Button>
                    <PlusIcon aria-hidden />
                    Dodaj obserwację
                </Button>
            </DialogTrigger>

            <DialogContent>
                <DialogTitle>Dodaj obserwację</DialogTitle>

                <DialogDescription>
                    Zapisz, kiedy i gdzie udało Ci się wypatrzeć chmurkę.
                </DialogDescription>

                <form
                    noValidate
                    className="flex flex-col gap-4"
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="cloudId">Chmurka</Label>
                        <div className="relative">
                            <Select
                                {...register('cloudId')}
                                className={cn(
                                    fieldClassName,
                                    'appearance-none pr-10',
                                )}
                                id="cloudId"
                                disabled={isSubmitting}
                                aria-invalid={!!errors.cloudId}
                                aria-describedby={
                                    errors.cloudId ? 'cloudId-error' : undefined
                                }
                                required
                            >
                                <option value="" disabled>
                                    Wybierz chmurkę
                                </option>
                                {clouds.map((cloud) => (
                                    <option key={cloud.id} value={cloud.id}>
                                        {cloud.name}
                                    </option>
                                ))}
                            </Select>
                            <ChevronDownIcon
                                aria-hidden
                                className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2"
                            />
                        </div>

                        <FieldError
                            id="cloudId-error"
                            message={errors.cloudId?.message}
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="spottedOn">Data obserwacji</Label>
                        <Input
                            {...register('spottedOn')}
                            className={fieldClassName}
                            id="spottedOn"
                            disabled={isSubmitting}
                            type="date"
                            aria-invalid={!!errors.spottedOn}
                            aria-describedby={
                                errors.spottedOn ? 'spottedOn-error' : undefined
                            }
                            required
                        />
                        <FieldError
                            id="spottedOn-error"
                            message={errors.spottedOn?.message}
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="place">Miejsce</Label>
                        <Input
                            {...register('place')}
                            className={fieldClassName}
                            id="place"
                            disabled={isSubmitting}
                            placeholder="np. Park miejski"
                            aria-invalid={!!errors.place}
                            aria-describedby={
                                errors.place ? 'place-error' : undefined
                            }
                            required
                        />
                        <FieldError
                            id="place-error"
                            message={errors.place?.message}
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="note">Notatka (opcjonalnie)</Label>
                        <Textarea
                            {...register('note')}
                            className={fieldClassName}
                            id="note"
                            aria-invalid={!!errors.note}
                            disabled={isSubmitting}
                            aria-describedby={
                                errors.note ? 'note-error' : undefined
                            }
                        />
                        <FieldError
                            id="note-error"
                            message={errors.note?.message}
                        />
                    </div>

                    {errors.root?.message && (
                        <p role="alert" className="text-sm text-error">
                            {errors.root.message}
                        </p>
                    )}

                    <div className="flex flex-wrap justify-end gap-2">
                        <DialogClose asChild>
                            <Button
                                type="button"
                                variant="outline"
                                disabled={isSubmitting}
                            >
                                Anuluj
                            </Button>
                        </DialogClose>

                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? 'Zapisywanie…' : 'Zapisz'}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
