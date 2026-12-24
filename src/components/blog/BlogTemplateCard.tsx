import React from 'react';
import Image from 'next/image';
import { FiArrowRight } from 'react-icons/fi';

import BlogCtaLink from '@/components/BlogCtaLink';
import { previewOf, type ITemplate } from '@/data/templates';

/** Top of the article: the free PDF that goes with this post. Outline button, as yellow is for trials. */
const BlogTemplateCard: React.FC<{ template: ITemplate; post: string }> = ({ template, post }) => {
    // "Fire alarm…" becomes "Free fire alarm…"; acronyms such as EICR stay as they are.
    const name = /^[A-Z][a-z]/.test(template.name) ? template.name[0].toLowerCase() + template.name.slice(1) : template.name;
    return (
    <aside className="not-prose mb-10 flex items-center gap-4 rounded-2xl border border-border bg-muted p-4 sm:gap-5 sm:p-5" aria-label="Free template">
        <Image
            src={previewOf(template)}
            alt=""
            width={72}
            height={102}
            className="hidden h-auto w-[72px] shrink-0 rounded border border-border bg-background shadow-sm sm:block"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
            <div>
                <p className="font-heading text-lg font-extrabold leading-snug text-foreground">Free {name}</p>
                <p className="mt-1 text-base leading-snug text-foreground/70">Fillable PDF for {template.standard}. No email needed.</p>
            </div>
            <BlogCtaLink
                href={`/templates/${template.slug}`}
                post={post}
                cta="template"
                placement="top"
                className="group inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-full border-[1.5px] border-foreground/80 px-5 font-heading text-[0.95rem] font-bold text-foreground transition-colors duration-mechanical hover:bg-foreground hover:text-background"
            >
                Get the template <FiArrowRight className="transition-transform duration-mechanical group-hover:translate-x-0.5" aria-hidden="true" />
            </BlogCtaLink>
        </div>
    </aside>
    );
};

export default BlogTemplateCard;
