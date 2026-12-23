'use client';

import Link from 'next/link';
import Image from 'next/image';
import React, { useState, useEffect } from 'react';
import { Transition } from '@headlessui/react';
import { HiOutlineXMark, HiBars3, HiChevronDown } from 'react-icons/hi2';

import Container from './Container';
import { TrialButton } from './CtaButtons';
import { ctaLinks } from '@/data/cta';
import { menuItems } from '@/data/menuItems';

const Header: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
        setOpenSubmenu(null);
    };

    const toggleSubmenu = (itemText: string) => {
        setOpenSubmenu(openSubmenu === itemText ? null : itemText);
    };

    const [scrolled, setScrolled] = useState(false);
    // Always solid: several pages open on a dark hero (PageHero), where a
    // transparent header left the dark nav text unreadable. Shadow once scrolled.

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 mx-auto w-full transition-all duration-300 bg-white/95 backdrop-blur-md ${scrolled ? 'shadow-sm' : 'shadow-[0_1px_0_var(--border)]'}`}>
            <Container className="!px-0">
                <nav className="mx-auto flex justify-between items-center py-2 px-5 md:py-4">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <Image
                            src="/images/opscel-logo.webp"
                            alt="Opscel"
                            width={300}
                            height={90}
                            className="h-11 md:h-14 w-auto"
                            priority
                        />
                    </Link>

                    {/* Desktop Menu */}
                    <ul className="hidden md:flex space-x-6 items-center">
                        {menuItems.map(item => (
                            <li key={item.text} className="relative group">
                                {item.groups ? (
                                    <>
                                        <Link
                                            href={item.url}
                                            className="text-foreground hover:text-foreground-accent transition-colors flex items-center gap-1 py-2"
                                        >
                                            {item.text}
                                            <HiChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" aria-hidden="true" />
                                        </Link>
                                        {/* Opens on hover and on keyboard focus */}
                                        <div className="absolute left-1/2 top-full z-50 w-[52rem] max-w-[calc(100vw-2.5rem)] -translate-x-1/2 pt-2 opacity-0 invisible transition-all duration-200 group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible">
                                            <div className="rounded-2xl border border-border bg-white p-6 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.35)]">
                                                <div className="grid grid-cols-4 gap-6">
                                                    {item.groups.map(group => (
                                                        <div key={group.title}>
                                                            <p className="mb-2 px-2 font-heading text-sm font-bold text-foreground">{group.title}</p>
                                                            <ul>
                                                                {group.items.map(sub => (
                                                                    <li key={sub.url}>
                                                                        <Link href={sub.url} className="block rounded-lg px-2 py-2 text-[0.95rem] leading-snug text-foreground/75 transition-colors hover:bg-muted hover:text-foreground">
                                                                            {sub.text}
                                                                        </Link>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    ))}
                                                </div>
                                                <Link href={item.url} className="mt-4 block border-t border-border px-2 pt-4 text-[0.95rem] font-semibold text-secondary hover:underline">
                                                    See one job go through all of it →
                                                </Link>
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <Link href={item.url} className="text-foreground hover:text-foreground-accent transition-colors">
                                        {item.text}
                                    </Link>
                                )}
                            </li>
                        ))}
                        <li>
                            <a
                                href="https://app.opscel.com/handler/sign-in"
                                className="text-foreground hover:text-foreground-accent transition-all duration-mechanical ease-mechanical"
                            >
                                Sign In
                            </a>
                        </li>
                        <li>
                            <TrialButton size="md" placement="header" />
                        </li>
                    </ul>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-2">
                        <a
                            href={ctaLinks.trial}
                            data-cta="header_mobile"
                            className="inline-flex h-11 items-center rounded-full bg-primary px-4 font-heading text-sm font-bold text-primary-foreground transition-colors duration-mechanical ease-mechanical hover:bg-primary-accent"
                        >
                            Start trial
                        </a>
                        <button
                            onClick={toggleMenu}
                            type="button"
                            className="bg-white border border-border text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-full w-11 h-11 flex items-center justify-center"
                            aria-controls="mobile-menu"
                            aria-expanded={isOpen}
                        >
                            {isOpen ? (
                                <HiOutlineXMark className="h-6 w-6" aria-hidden="true" />
                            ) : (
                                <HiBars3 className="h-6 w-6" aria-hidden="true" />
                            )}
                            <span className="sr-only">Toggle navigation</span>
                        </button>
                    </div>
                </nav>
            </Container>

            {/* Mobile Menu with Transition */}
            <Transition
                show={isOpen}
                enter="transition ease-out duration-200 transform"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="transition ease-in duration-75 transform"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
            >
                <div id="mobile-menu" className="md:hidden bg-white shadow-lg max-h-[80vh] overflow-y-auto">
                    <ul className="flex flex-col pt-1 pb-6 px-6">
                        {menuItems.map(item => (
                            <li key={item.text} className="border-b border-gray-100 last:border-0">
                                {item.groups ? (
                                    <div>
                                        <button
                                            onClick={() => toggleSubmenu(item.text)}
                                            className="w-full flex items-center justify-between py-3 text-foreground hover:text-secondary"
                                        >
                                            <span>{item.text}</span>
                                            <HiChevronDown
                                                className={`w-5 h-5 transition-transform ${openSubmenu === item.text ? 'rotate-180' : ''}`}
                                            />
                                        </button>
                                        <Transition
                                            show={openSubmenu === item.text}
                                            enter="transition-all duration-200 ease-out"
                                            enterFrom="opacity-0 max-h-0"
                                            enterTo="opacity-100 max-h-[70rem]"
                                            leave="transition-all duration-150 ease-in"
                                            leaveFrom="opacity-100 max-h-[70rem]"
                                            leaveTo="opacity-0 max-h-0"
                                        >
                                            <div className="overflow-hidden">
                                                <div className="pb-2">
                                                    <Link
                                                        href={item.url}
                                                        className="flex min-h-[44px] items-center pl-4 text-base font-semibold text-secondary"
                                                        onClick={toggleMenu}
                                                    >
                                                        All features →
                                                    </Link>
                                                    {item.groups.map(group => (
                                                        <div key={group.title} className="pt-2">
                                                            <p className="pl-4 pt-1 font-heading text-sm font-bold text-foreground">{group.title}</p>
                                                            {group.items.map(sub => (
                                                                <Link
                                                                    key={sub.url}
                                                                    href={sub.url}
                                                                    className="flex min-h-[44px] items-center pl-4 text-base text-foreground/75 hover:bg-muted"
                                                                    onClick={toggleMenu}
                                                                >
                                                                    {sub.text}
                                                                </Link>
                                                            ))}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </Transition>
                                    </div>
                                ) : (
                                    <Link href={item.url} className="block py-3 text-foreground hover:text-secondary" onClick={toggleMenu}>
                                        {item.text}
                                    </Link>
                                )}
                            </li>
                        ))}
                        <li className="pt-4">
                            <a
                                href="https://app.opscel.com/handler/sign-in"
                                className="text-foreground hover:text-secondary block py-2"
                                onClick={toggleMenu}
                            >
                                Sign In
                            </a>
                        </li>
                        <li className="pt-2">
                            <a
                                href={ctaLinks.trial}
                                data-cta="mobile_menu"
                                className="flex h-12 items-center justify-center rounded-full bg-primary font-heading font-bold text-primary-foreground transition-colors duration-mechanical ease-mechanical hover:bg-primary-accent"
                                onClick={toggleMenu}
                            >
                                Start free trial
                            </a>
                        </li>
                    </ul>
                </div>
            </Transition>
        </header>
    );
};

export default Header;
