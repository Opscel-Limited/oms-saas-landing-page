import { docGuides } from '@/data/docs';
import { posterPath, type VideoSlug } from '@/data/videos';

export interface IDocsVideoCard {
    video: VideoSlug;
    title: string;
    /** "2:36" */
    length: string;
    poster: string;
    /** The guide section the video sits in. */
    href: string;
    guideTitle: string;
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/**
 * Every support video, once, linked to the first guide section that plays it.
 * Read from the guides themselves, so a video added to a guide shows up here
 * with nothing else to update. Videos not yet on YouTube are left out.
 */
export function getDocsVideos(): IDocsVideoCard[] {
    const seen = new Map<string, IDocsVideoCard>();
    for (const guide of docGuides) {
        for (const section of guide.sections) {
            for (const sub of section.subsections ?? []) {
                const v = sub.video;
                if (!v || !v.youtubeId || seen.has(v.video)) continue;
                seen.set(v.video, {
                    video: v.video,
                    title: v.videoTitle,
                    length: mmss(v.duration),
                    poster: posterPath(v.video),
                    href: `/docs/${guide.slug}#${section.id}`,
                    guideTitle: guide.title ?? guide.slug,
                });
            }
        }
    }
    return Array.from(seen.values());
}
