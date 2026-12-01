import React from 'react';
import Image from 'next/image';
import clsx from 'clsx';

/**
 * An on-site photo with a small Opscel status card floating over its corner,
 * so the picture reads as "this, recorded in the app". The card is decorative
 * (example data), hidden from screen readers; the photo carries the alt text.
 *
 * The photos are AI-generated illustrations: never use them where they would
 * suggest a real customer, testimonial or team member.
 */
interface Props {
    src: string;
    alt: string;
    status: { title: string; meta: string };
    priority?: boolean;
    className?: string;
}

const SitePhoto: React.FC<Props> = ({ src, alt, status, priority, className }) => (
    <figure className={clsx('relative', className)}>
        <div className="overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] ring-1 ring-black/5">
            <Image
                src={src}
                alt={alt}
                width={1376}
                height={768}
                priority={priority}
                sizes="(max-width: 1024px) 100vw, 560px"
                className="h-auto w-full"
            />
        </div>
        <div
            aria-hidden="true"
            className="absolute -bottom-5 left-4 sm:left-6 flex items-center gap-3 rounded-2xl bg-card px-4 py-3 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.45)] ring-1 ring-black/5 motion-safe:animate-[feed-in_0.6s_0.5s_cubic-bezier(0.2,0.8,0.2,1)_both]"
        >
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-[10px] bg-success text-white">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8.5l3 3 7-7" /></svg>
            </span>
            <span className="flex flex-col">
                <span className="text-[0.95rem] font-semibold leading-tight text-foreground">{status.title}</span>
                <span className="text-[0.8rem] text-foreground/70">{status.meta}</span>
            </span>
        </div>
    </figure>
);

export default SitePhoto;
