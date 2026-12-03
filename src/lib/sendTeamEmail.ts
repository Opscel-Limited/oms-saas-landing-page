import { companyDetails } from '@/data/companyDetails';

// Emails from the website to the team, via Resend (the same provider the app
// uses). Needs RESEND_API_KEY; CONTACT_FROM_EMAIL / CONTACT_TO_EMAIL override
// the sender and recipient. Server-only.

export type SendResult = 'sent' | 'not_configured' | 'failed';

export const escapeHtml = (s: string) =>
    s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export async function sendTeamEmail(opts: {
    subject: string;
    rows: [string, string][];
    body?: string;
    replyTo?: string;
}): Promise<SendResult> {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) return 'not_configured';

    const rows = opts.rows.filter(([, v]) => v);
    const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}${opts.body ? `\n\n${opts.body}` : ''}`;
    const html = `<table cellpadding="4">${rows.map(([k, v]) => `<tr><td><b>${escapeHtml(k)}</b></td><td>${escapeHtml(v)}</td></tr>`).join('')}</table>${opts.body ? `<p style="white-space:pre-wrap">${escapeHtml(opts.body)}</p>` : ''}`;

    try {
        const res = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                from: process.env.CONTACT_FROM_EMAIL || 'Opscel website <noreply@opscel.com>',
                to: [process.env.CONTACT_TO_EMAIL || companyDetails.contact.generalEmail],
                ...(opts.replyTo && { reply_to: opts.replyTo }),
                subject: opts.subject,
                text,
                html,
            }),
        });
        if (!res.ok) {
            console.error('[email] Resend refused', res.status, await res.text().catch(() => ''));
            return 'failed';
        }
        return 'sent';
    } catch (err) {
        console.error('[email] Resend unreachable', err);
        return 'failed';
    }
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
