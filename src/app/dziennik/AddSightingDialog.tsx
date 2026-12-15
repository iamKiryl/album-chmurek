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

type AddSightingDialogProps = {
    clouds: Pick<Cloud, 'id' | 'name'>[];
};

export function AddSightingDialog({ clouds }: AddSightingDialogProps) {
    const fieldClassName =
        'rounded-xl border-2 border-outline-variant text-base';
    return (
        <Dialog>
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
                    className="flex flex-col gap-4"
                    onSubmit={(event) => event.preventDefault()}
                >
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="cloudId">Chmurka</Label>
                        <div className="relative">
                            <Select
                                className={cn(
                                    fieldClassName,
                                    'appearance-none pr-10',
                                )}
                                id="cloudId"
                                name="cloudId"
                                defaultValue=""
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
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="spottedOn">Data obserwacji</Label>
                        <Input
                            className={fieldClassName}
                            id="spottedOn"
                            name="spottedOn"
                            type="date"
                            required
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="place">Miejsce</Label>
                        <Input
                            className={fieldClassName}
                            id="place"
                            name="place"
                            placeholder="np. Park miejski"
                            required
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="note">Notatka (opcjonalnie)</Label>
                        <Textarea
                            className={fieldClassName}
                            id="note"
                            name="note"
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
