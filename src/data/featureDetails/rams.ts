import { IFeatureDetail } from '@/types';

export const ramsDetail: IFeatureDetail = {
    slug: 'rams',
    title: 'Know Who Read the RAMS, and Which Version',
    subtitle: 'RAMS',
    metaTitle: 'RAMS Software for Fire and Electrical Contractors',
    metaDescription: 'Start each job from the site\'s approved RAMS, get every engineer\'s sign-off on their phone, and let clients approve by link. Every version is kept.',
    heroDescription: 'Start each job from the RAMS already approved for that site. Every engineer confirms they have read it on their own phone, and your client can approve it from a link in the email.',
    iconId: 'icon-compliance-shield',

    sections: [
        {
            eyebrow: 'Client Approval',
            title: 'Your Client Approves It Without Logging In',
            description: 'Email the RAMS and ask for approval. The client opens the link, reads the PDF and picks one of three answers. The answer is saved on the job. Try it here.',
            bullets: [
                'Approve, approve with comments, or reject',
                'Set which clients and sites need approval, and how many days ahead',
                'A warning when the visit is closer than the client\'s lead time'
            ],
            mockup: 'rams-client-approval'
        },
        {
            eyebrow: 'Your Engineers',
            title: 'Each Engineer Signs for Themselves',
            description: 'Two engineers on a job means two confirmations, each with a time. If the office changes a hazard or the method, everyone is asked to read it again.',
            bullets: [
                'Works with no signal and sends when the phone is back online',
                'Moving the visit doesn\'t ask everyone to confirm again',
                'The office can see who has confirmed and who hasn\'t'
            ],
            mockup: 'rams-field-signoff'
        },
        {
            eyebrow: 'In the Office',
            title: 'Every Version You Sent Is Still There',
            description: 'When a RAMS goes out, Opscel keeps a numbered copy with its own PDF. You can edit the RAMS afterwards, and the copy your client received stays as it was.',
            bullets: [
                'The job tells you if the RAMS has changed since you sent it',
                'Completing the job saves a final copy',
                'Download any version from the job'
            ],
            mockup: 'rams-job-card'
        }
    ],

    stats: [
        { value: '3 answers', label: 'Approve, approve with comments, or reject. No login needed' },
        { value: '12 months', label: 'The default review date for a site\'s RAMS, with an email 30 days before' },
        { value: 'Every version', label: 'Kept with its own PDF, so you can show exactly what the client received' }
    ],

    howItWorksSteps: [
        { stepNumber: 1, title: 'Approve a RAMS for the Site', description: 'Write it once for each site, or for each type of work there. New jobs at the site start from it.' },
        { stepNumber: 2, title: 'Adjust It for the Job', description: 'Add anything that is different this time. Pick common hazards from the library, with their ratings and control measures filled in.' },
        { stepNumber: 3, title: 'Send It and Get Approval', description: 'Email the PDF to the site contacts. If the client needs to approve it, they answer from the link.' },
        { stepNumber: 4, title: 'Engineers Confirm on Site', description: 'Each engineer reads it on their phone and confirms before starting work. Their names print on the next copy you send.' }
    ],

    featureHighlights: [
        { iconId: 'icon-custom-dropdown', title: 'A Hazard Library, Ready to Use', description: 'Common fire alarm, emergency lighting and extinguisher hazards come ready with ratings and controls. Save your own wording to use next time.' },
        { iconId: 'icon-job-workflow', title: 'Templates for Each Type of Work', description: 'Give each service type its usual hazards, controls and method. Opscel fills in the site and customer names on every job.' },
        { iconId: 'icon-maintenance-schedule', title: 'Yearly Reviews You Won\'t Miss', description: 'Opscel emails you 30 days before a site\'s RAMS is due for review, and the site shows which ones are overdue.' },
        { iconId: 'icon-service-history', title: 'Recurring Visits Stay Current', description: 'Visits created from a service contract use the site\'s latest approved RAMS, with no need to edit the contract.' },
        { iconId: 'icon-activity-log', title: 'Emergency Call-Out? Say Why', description: 'You can send a RAMS without asking for approval. Opscel keeps the reason on the job.' },
        { iconId: 'icon-user-roles', title: 'It Never Stops the Job', description: 'A missing approval shows on the job, but it won\'t block your schedule or stop an engineer checking in.' }
    ],

    faq: [
        {
            question: 'Which plan includes RAMS?',
            answer: 'The Business plan. A basic risk assessment on each job, with hazards, PPE and control measures, is on every plan.'
        },
        {
            question: 'Does my client need an account to approve?',
            answer: 'No. The link in the email is all they need. Clients who use the customer portal can also answer there once the job is scheduled.'
        },
        {
            question: 'What if I change the RAMS after sending it?',
            answer: 'The copy you sent stays as it was, with its own number and PDF. The job shows that the RAMS has been edited since, so you know to send the new version.'
        },
        {
            question: 'Is client approval a legal requirement?',
            answer: 'Not in itself. The law asks you to assess the risks, record the significant findings if you have five or more employees, and give your workers the information they need. Many clients, principal contractors and trade schemes ask for a method statement and approval on top.'
        },
        {
            question: 'Does it help with CHAS and SafeContractor?',
            answer: 'It helps you keep the records. These schemes expect RAMS written for the site and reviewed at least every 12 months. Opscel keeps an approved RAMS for each site, with a review date and a history of who approved each version.'
        },
        {
            question: 'Can engineers confirm with no signal?',
            answer: 'Yes. The confirmation is saved on the phone with the time they tapped it, and sends when the phone is back online.'
        }
    ],

    ctaText: 'Start free trial',
    ctaUrl: 'https://app.opscel.com/handler/sign-up'
};
