export const ctaDetails = {
    heading: 'See if it fits.',
    subheading: '30-day free trial with full access, then 50% off your first 3 months. Or book a 30-minute demo and we\'ll walk you through a real job.',
    appStoreUrl: '#',
    googlePlayUrl: '#'
}

// Where every trial and demo button points. Demo buttons go to our own /demo
// page (the scheduler is embedded there), so a demo click never leaves the site.
export const ctaLinks = {
    trial: 'https://app.opscel.com/handler/sign-up',
    demo: '/demo',
    // Google appointment schedule behind calendar.app.google/Tp8Hwzbf6tVMGDkW6;
    // `?gv=true` is Google's embeddable view of it.
    demoScheduler: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ2WJx-hxoaRBvMcq7wjVXwPiDI4pD2mkbE2tWLxNspWArAeeu5BTEG5glHo-McFkE7MHwoG3EaN?gv=true',
    demoSchedulerDirect: 'https://calendar.app.google/Tp8Hwzbf6tVMGDkW6',
}

// The one reassurance line under every trial button (matches the trial terms
// in pricing.ts and the FAQ: card at signup, first charge on day 30).
export const trialReassurance = 'No charge until day 30 · Cancel anytime'
