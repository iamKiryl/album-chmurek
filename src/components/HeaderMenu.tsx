'use client';

import { MenuIcon, XIcon } from 'lucide-react';
import Link from 'next/link';
import { type ReactNode, useRef, useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

export function HeaderMenu({ children }: { children: ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const navigation = [
        { href: '/kolekcja', label: 'Kolekcja' },
        { href: '/dziennik', label: 'Dziennik' },
    ] as const;
    const pathname = usePathname();

    useEffect(() => {
        if (!isOpen) return;

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key !== 'Escape') return;
            setIsOpen(false);
            buttonRef.current?.focus();
        }

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    return (
        <>
            <Button
                ref={buttonRef}
                variant="ghost"
                size="icon"
                className="ml-auto md:hidden"
                aria-label={isOpen ? 'Zamknij menu' : 'Otwórz menu'}
                aria-expanded={isOpen}
                aria-controls="header-menu"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <XIcon aria-hidden /> : <MenuIcon aria-hidden />}
            </Button>

            <div
                id="header-menu"
                className={cn(
                    'grid w-full transition-[grid-template-rows,opacity,visibility] duration-200 ease-in-out motion-reduce:transition-none md:block md:w-auto md:flex-1',
                    isOpen
                        ? 'visible grid-rows-[1fr] opacity-100'
                        : 'invisible grid-rows-[0fr] opacity-0 md:visible md:opacity-100',
                )}
            >
                <div className="min-h-0 overflow-hidden md:overflow-visible">
                    <div className="flex flex-col items-end gap-4 pt-4 md:flex-row md:items-center md:pt-0">
                        <nav
                            aria-label="Główna"
                            className="flex flex-col items-end gap-1 md:flex-row md:items-center"
                        >
                            {navigation.map(({ href, label }) => {
                                const isActive =
                                    pathname === href ||
                                    pathname.startsWith(`${href}/`);

                                return (
                                    <Button
                                        key={href}
                                        asChild
                                        variant="ghost"
                                        size="sm"
                                        className={cn(
                                            isActive && 'text-primary',
                                        )}
                                    >
                                        <Link
                                            href={href}
                                            aria-current={
                                                pathname === href
                                                    ? 'page'
                                                    : undefined
                                            }
                                            onClick={() => setIsOpen(false)}
                                        >
                                            {label}
                                        </Link>
                                    </Button>
                                );
                            })}
                        </nav>

                        {children}
                    </div>
                </div>
            </div>
        </>
    );
}
