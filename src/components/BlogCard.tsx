import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { IBlogPostMeta } from '@/types';
import { authors } from '@/data/authors';
import { tradeOf, TRADE_LABEL, TRADE_CHIP } from '@/lib/blogTrade';

interface Props {
    post: IBlogPostMeta;
}

const BlogCard: React.FC<Props> = ({ post }) => {
    const author = authors[post.author];
    const trade = tradeOf(post);

    return (
        <Link href={`/blog/${post.slug}`} className="group block h-full">
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(0,0,0,0.4)]">
                {post.heroImage && (
                    <div className="aspect-[16/9] overflow-hidden bg-muted">
                        <Image
                            src={post.heroImage}
                            alt=""
                            width={800}
                            height={450}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    </div>
                )}
                <div className="flex flex-1 flex-col gap-3 p-6">
                    <span className={`w-fit rounded-full px-2.5 py-1 text-xs font-bold ${TRADE_CHIP[trade]}`}>{TRADE_LABEL[trade]}</span>
                    <h2 className="font-heading text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-secondary md:text-xl">
                        {post.title}
                    </h2>
                    <p className="line-clamp-2 text-sm leading-relaxed text-foreground/70">{post.description}</p>
                    <p className="mt-auto pt-2 text-xs text-foreground/60">
                        {author?.name ?? post.author} · {post.readingTime} min read
                    </p>
                </div>
            </article>
        </Link>
    );
};

export default BlogCard;
