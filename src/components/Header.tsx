import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { setRole } from '@/lib/session/actions';
import { getRole, roleLabels, roleSchema } from '@/lib/session/role';
import { HeaderMenu } from '@/components/HeaderMenu';

export async function Header() {
    const currentRole = await getRole();

    return (
        <header className="border-b-2 border-outline-variant bg-surface-container">
            <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-4 px-4 py-3 md:flex-nowrap md:gap-6 md:px-8">
                <Link
                    href="/kolekcja"
                    className="flex items-center gap-2 rounded-full text-lg font-bold"
                >
                    <Image
                        src="/chmurki/chmurbert.svg"
                        alt=""
                        width={44}
                        height={47}
                    />
                    Album chmurek
                </Link>

                <HeaderMenu>
                    <form action={setRole} className="md:ml-auto">
                        <fieldset className="flex items-center gap-1 rounded-full border-2 border-outline-variant bg-surface-container p-1">
                            <legend className="sr-only">Rola</legend>
                            {roleSchema.options.map((role) => (
                                <Button
                                    key={role}
                                    name="role"
                                    value={role}
                                    size="sm"
                                    variant={
                                        role === currentRole
                                            ? 'primary'
                                            : 'ghost'
                                    }
                                    aria-pressed={role === currentRole}
                                >
                                    {roleLabels[role]}
                                </Button>
                            ))}
                        </fieldset>
                    </form>
                </HeaderMenu>
            </div>
        </header>
    );
}
