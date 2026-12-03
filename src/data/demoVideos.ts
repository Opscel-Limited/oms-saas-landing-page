// The short sales demos behind the "watch the 2-minute demo" form, one per
// sector. Separate from src/data/videos.ts (the support-page registry, whose
// build check needs posters cut from the take's mp4). YouTube Unlisted or
// Public, never Private (.claude/skills/support-videos.md §1).
//
// Add a sector's own video by setting its youtubeId; until then a sector
// without one plays `fallback` and says so.

export type Sector = 'fire' | 'electrical';

export interface IDemoVideo {
    youtubeId: string | null;
    title: string;
    /** Local poster under /public, so nothing loads from Google before play. */
    poster: string;
}

export const SECTORS: Record<Sector, { label: string; short: string; video: IDemoVideo | null }> = {
    fire: {
        label: 'Fire safety',
        short: 'Fire',
        video: {
            youtubeId: 'MoY-u8S87OU',
            title: 'Opscel in 2 minutes: fire alarm servicing',
            poster: '/images/videos/sales-demo-fire/poster.webp',
        },
    },
    electrical: {
        label: 'Electrical',
        short: 'Electrical',
        video: {
            youtubeId: '4QL462vozks',
            title: 'Opscel for electricians: job management and EICRs',
            // YouTube's auto frame at ~25% (maxres1); its default thumbnail is a blank frame
            poster: '/images/videos/sales-demo-electrical/poster.webp',
        },
    },
};

export const FALLBACK_SECTOR: Sector = 'fire';

export const videoFor = (s: Sector) => SECTORS[s].video ?? SECTORS[FALLBACK_SECTOR].video!;
