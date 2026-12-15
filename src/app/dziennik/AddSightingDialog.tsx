'use client';

import { Button } from '@/components/ui/button';
import { ChevronDownIcon, PlusIcon } from 'lucide-react';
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
import { cn } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
    sightingFormSchema,
    type SightingFormValues,
} from '@/lib/sightings/schemas';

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
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<SightingFormValues>({
        resolver: zodResolver(sightingFormSchema),
        defaultValues: {
            cloudId: '',
            spottedOn: '',
            place: '',
            note: '',
        },
    });

    const fieldClassName =
        'rounded-xl border-2 border-outline-variant text-base';
    return (
        <Dialog
            onOpenChange={(open) => {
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
                    onSubmit={handleSubmit(() => {
                        // TODO: Save observation using a Server Action.
                    })}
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
                                defaultValue=""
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
                            aria-describedby={
                                errors.note ? 'note-error' : undefined
                            }
                        />
                        <FieldError
                            id="note-error"
                            message={errors.note?.message}
                        />
                    </div>

                    <div className="flex flex-wrap justify-end gap-2">
                        <DialogClose asChild>
                            <Button type="button" variant="outline">
                                Anuluj
                            </Button>
                        </DialogClose>

                        <Button type="submit">Zapisz</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
