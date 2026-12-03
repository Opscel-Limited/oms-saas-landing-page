import { NextResponse } from 'next/server';

import { sendTeamEmail, isEmail } from '@/lib/sendTeamEmail';

// Contact form → email to the team (src/lib/sendTeamEmail.ts). Without
// RESEND_API_KEY it answers 503 and the form shows the visitor a direct email
// link instead, so no message is ever silently lost.

const SUBJECTS: Record<string, string> = {
    general: 'General enquiry',
    demo: 'Demo request',
    pricing: 'Pricing question',
    support: 'Technical support',
    partnership: 'Partnership',
};
const TEAM_SIZES = ['', 'Just me', '2–5', '6–15', '16+'];
const MIN_FILL_MS = 2500; // a human takes longer than this to fill the form

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
    let body: Record<string, unknown>;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: 'invalid' }, { status: 400 });
    }

    // Bots: a filled hidden field, or a form submitted faster than a person could.
    const startedAt = Number(body.startedAt);
    if (clean(body.website, 200) || !startedAt || Date.now() - startedAt < MIN_FILL_MS) {
        return NextResponse.json({ ok: true }); // pretend success, send nothing
    }

    const name = clean(body.name, 120);
    const email = clean(body.email, 200);
    const company = clean(body.company, 160);
    const phone = clean(body.phone, 40);
    const subjectKey = clean(body.subject, 20);
    const teamSize = clean(body.teamSize, 10);
    const message = clean(body.message, 5000);

    if (!name || !message || !isEmail(email) || !SUBJECTS[subjectKey] || !TEAM_SIZES.includes(teamSize)) {
        return NextResponse.json({ error: 'invalid' }, { status: 400 });
    }

    const result = await sendTeamEmail({
        subject: `[${SUBJECTS[subjectKey]}] ${name}${company ? `, ${company}` : ''}`,
        rows: [['Name', name], ['Email', email], ['Company', company], ['Phone', phone], ['Team size', teamSize], ['Topic', SUBJECTS[subjectKey]]],
        body: message,
        replyTo: email,
    });
    if (result === 'not_configured') return NextResponse.json({ error: 'not_configured' }, { status: 503 });
    if (result === 'failed') return NextResponse.json({ error: 'send_failed' }, { status: 502 });
    return NextResponse.json({ ok: true });
}
