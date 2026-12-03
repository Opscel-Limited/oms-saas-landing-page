import { NextResponse } from 'next/server';

import { sendTeamEmail, isEmail } from '@/lib/sendTeamEmail';
import { SECTORS, type Sector } from '@/data/demoVideos';

// Video lead: a visitor picked a sector and gave an email to watch the demo.
// The visitor gets the video either way (the form never blocks on this), so a
// send failure is only logged.

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
    let body: Record<string, unknown>;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: 'invalid' }, { status: 400 });
    }
    if (clean(body.website, 200)) return NextResponse.json({ ok: true }); // honeypot

    const email = clean(body.email, 200);
    const sector = clean(body.sector, 20) as Sector;
    const page = clean(body.page, 200);
    if (!isEmail(email) || !SECTORS[sector]) return NextResponse.json({ error: 'invalid' }, { status: 400 });

    const result = await sendTeamEmail({
        subject: `[Video lead] ${SECTORS[sector].label}: ${email}`,
        rows: [['Email', email], ['Sector', SECTORS[sector].label], ['Watched from', page]],
        replyTo: email,
    });
    if (result !== 'sent') console.error('[lead] not emailed:', result, sector);
    return NextResponse.json({ ok: true, emailed: result === 'sent' });
}
