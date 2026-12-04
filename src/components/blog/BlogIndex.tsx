'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import clsx from 'clsx';
import { FiArrowRight } from 'react-icons/fi';

import BlogCard from '@/components/BlogCard';
import { tradeOf, TRADE_LABEL, type BlogTrade } from '@/lib/blogTrade';
import type { IBlogPostMeta } from '@/types';

const FILTERS: ('all' | BlogTrade)[] = ['all', 'fire', 'electrical', 'business', 'product'];

/** Featured latest post, a trade filter, then the grid. */
const BlogIndex: React.FC<{ posts: IBlogPostMeta[] }> = ({ posts }) => {
    const [filter, setFilter] = useState<'all' | BlogTrade>('all');
    const counts = Object.fromEntries(FILTERS.map((f) => [f, f === 'all' ? posts.length : posts.filter((p) => tradeOf(p) === f).length]));
    const featured = filter === 'all' ? posts[0] : null;
    const grid = filter === 'all' ? posts.slice(1) : posts.filter((p) => tradeOf(p) === filter);

    return (
        <div className="flex flex-col gap-10">
            <div role="group" aria-label="Filter by trade" className="flex flex-wrap gap-2">
                {FILTERS.filter((f) => counts[f] > 0).map((f) => (
                    <button
                        key={f}
                        type="button"
                        onClick={() => setFilter(f)}
                        aria-pressed={filter === f}
                        className={clsx(
                            'inline-flex h-11 items-center gap-2 rounded-full border px-4 text-[0.95rem] font-semibold transition-colors duration-mechanical',
                            filter === f ? 'border-foreground bg-foreground text-background' : 'border-border text-foreground hover:border-foreground/50',
                        )}
                    >
                        {f === 'all' ? 'All' : TRADE_LABEL[f]}
                        <span className={clsx('rounded-full px-1.5 text-xs', filter === f ? 'bg-white/20' : 'bg-muted text-foreground/70')}>{counts[f]}</span>
                    </button>
                ))}
            </div>

            {featured && (
                <Link href={`/blog/${featured.slug}`} className="group grid overflow-hidden rounded-3xl bg-[#0b1030] text-white md:grid-cols-[1.25fr_1fr]">
                    {featured.heroImage && (
                        <span className="relative block aspect-[16/9] overflow-hidden md:aspect-auto md:min-h-[360px]">
                            <Image src={featured.heroImage} alt="" fill sizes="(max-width: 768px) 100vw, 60vw" priority className="object-cover transition-transform duration-500 group-hover:scale-105" />
                        </span>
                    )}
                    <span className="flex flex-col justify-center gap-4 p-7 md:p-10">
                        <span className="w-fit rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">Latest · {TRADE_LABEL[tradeOf(featured)]}</span>
                        <span className="font-heading text-2xl font-extrabold leading-tight md:text-3xl">{featured.title}</span>
                        <span className="line-clamp-3 text-white/75">{featured.description}</span>
                        <span className="inline-flex items-center gap-2 font-semibold text-primary">
                            Read the guide <FiArrowRight className="transition-transform duration-mechanical group-hover:translate-x-0.5" aria-hidden="true" />
                        </span>
                    </span>
                </Link>
            )}

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {grid.map((post) => (
                    <BlogCard key={post.slug} post={post} />
                ))}
            </div>
        </div>
    );
};

export default BlogIndex;
