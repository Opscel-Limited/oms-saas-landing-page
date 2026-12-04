'use client';

import { useEffect, useState } from 'react';
import clsx from 'clsx';

interface IHeading { id: string; text: string; level: number }

/** "On this page", with the section being read highlighted. */
const BlogToc: React.FC<{ headings: IHeading[] }> = ({ headings }) => {
    const [active, setActive] = useState<string | null>(headings[0]?.id ?? null);

    useEffect(() => {
        const els = headings.map((h) => document.getElementById(h.id)).filter((e): e is HTMLElement => !!e);
        if (els.length === 0) return;
        const io = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if (visible[0]) setActive(visible[0].target.id);
            },
            { rootMargin: '-110px 0px -65% 0px' },
        );
        els.forEach((e) => io.observe(e));
        return () => io.disconnect();
    }, [headings]);

    return (
        <nav aria-label="On this page">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.08em] text-foreground/60">On this page</p>
            <ul className="flex flex-col">
                {headings.map((h) => (
                    <li key={h.id}>
                        <a
                            href={`#${h.id}`}
                            aria-current={active === h.id ? 'location' : undefined}
                            className={clsx(
                                'block border-l-[3px] py-1.5 text-sm leading-snug transition-colors duration-200',
                                h.level === 3 ? 'pl-6 text-[0.8rem]' : 'pl-3.5',
                                active === h.id ? 'border-primary font-semibold text-foreground' : 'border-border text-foreground/60 hover:text-foreground',
                            )}
                        >
                            {h.text}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default BlogToc;
