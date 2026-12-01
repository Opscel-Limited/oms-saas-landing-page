import { NextResponse } from 'next/server';

import { companyDetails } from '@/data/companyDetails';

// Contact form → email to the team, via Resend (the same provider the app uses).
// Needs RESEND_API_KEY on the Vercel project, and a sender on a domain verified
// in Resend (CONTACT_FROM_EMAIL, default noreply@opscel.com). CONTACT_TO_EMAIL
// overrides where it goes (default hello@opscel.com). Without the key it answers
// 503 and the form shows the visitor a direct email link instead, so no message
// is ever silently lost.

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
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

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

    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !SUBJECTS[subjectKey] || !TEAM_SIZES.includes(teamSize)) {
        return NextResponse.json({ error: 'invalid' }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) return NextResponse.json({ error: 'not_configured' }, { status: 503 });

    const rows: [string, string][] = [
        ['Name', name], ['Email', email], ['Company', company], ['Phone', phone],
        ['Team size', teamSize], ['Topic', SUBJECTS[subjectKey]],
    ];
    const text = `${rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${message}`;
    const html = `<table cellpadding="4">${rows.filter(([, v]) => v).map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join('')}</table><p style="white-space:pre-wrap">${esc(message)}</p>`;

    try {
        const res = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                from: process.env.CONTACT_FROM_EMAIL || 'Opscel website <noreply@opscel.com>',
                to: [process.env.CONTACT_TO_EMAIL || companyDetails.contact.generalEmail],
                reply_to: email,
                subject: `[${SUBJECTS[subjectKey]}] ${name}${company ? `, ${company}` : ''}`,
                text,
                html,
            }),
        });
        if (!res.ok) {
            console.error('[contact] Resend refused', res.status, await res.text().catch(() => ''));
            return NextResponse.json({ error: 'send_failed' }, { status: 502 });
        }
    } catch (err) {
        console.error('[contact] Resend unreachable', err);
        return NextResponse.json({ error: 'send_failed' }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
}
