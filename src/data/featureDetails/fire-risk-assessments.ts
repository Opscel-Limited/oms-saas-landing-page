import { IFeatureDetail } from '@/types';

export const fireRiskAssessmentsDetail: IFeatureDetail = {
    slug: 'fire-risk-assessments',
    title: 'Fire Risk Assessments That Ask Your Questions',
    subtitle: 'Fire Risk Assessments',
    metaTitle: 'Fire Risk Assessment Software for UK Assessors',
    metaDescription: 'Build your own fire risk assessment templates, tap suggested answers on site, and issue a report with photos and a dated action plan. On every plan.',
    heroDescription: 'Set up your own questions and the answers you type most often. Your assessors tap instead of typing, and the client gets a numbered report with photos and a dated action plan.',
    iconId: 'icon-compliance-shield',

    sections: [
        {
            eyebrow: 'On Site',
            title: 'Stop Typing the Same Finding Twice',
            description: 'When an answer shows a problem, the assessor sees the comments you wrote for that question. One tap adds the comment and another adds the action. Try it here.',
            bullets: [
                'Suggestions add to what the assessor typed and never replace it',
                'Everything a suggestion fills in can be changed',
                'Works on the phone and in the office'
            ],
            mockup: 'fra-suggested-answers'
        },
        {
            eyebrow: 'Your Templates',
            title: 'A Block of Flats Isn\'t a Small Office',
            description: 'Build a template for each kind of premises you assess. Start from Opscel\'s questions or a blank page, then link the template to a service type so the right one loads with the job.',
            bullets: [
                'Up to 20 sections, in the order you want',
                'Help text under a question for newer assessors',
                'Changing a template never alters a report you\'ve already started'
            ],
            mockup: 'fra-templates-editor'
        },
        {
            eyebrow: 'The Report',
            title: 'An Action Plan Your Client Can Work Through',
            description: 'The report ends with what you found, what to do about it, how serious it is and when it is due. Opscel works out each due date from the date of the assessment.',
            bullets: [
                'High, Medium or Low Severity on every action',
                'Up to three photos on each action',
                'Your choice of photo on the front cover'
            ],
            mockup: 'fra-action-plan'
        }
    ],

    stats: [
        { value: 'Every plan', label: 'Fire risk assessments and your own templates are included from Starter up' },
        { value: '30 photos', label: 'Across the front cover, questions and actions' },
        { value: '4 timescales', label: 'From 7 days to 12 months, with the due date worked out for you' }
    ],

    howItWorksSteps: [
        { stepNumber: 1, title: 'Write Your Template', description: 'Edit a copy of Opscel\'s questions or start from scratch. Add the comments and actions your assessors use most.' },
        { stepNumber: 2, title: 'Assess the Premises', description: 'Add a fire risk assessment to the job. The assessor answers on the phone or in the office, with suggestions where there is a problem.' },
        { stepNumber: 3, title: 'Build the Action Plan', description: 'Give each action a severity and a timescale, and pick the photos that show it.' },
        { stepNumber: 4, title: 'Sign and Issue', description: 'The assessor signs, and Opscel issues a numbered PDF with a review-by date.' }
    ],

    featureHighlights: [
        { iconId: 'icon-custom-dropdown', title: 'The Right Template Loads Itself', description: 'Opscel uses the template linked to the job\'s service type. If there isn\'t one, it uses your default.' },
        { iconId: 'icon-smart-prompt', title: 'Ready-Made Actions', description: 'Save a finding, recommendation, severity and timescale with an answer, then add all four to the action plan with one tap.' },
        { iconId: 'icon-photo-capture', title: 'Photos Beside the Question', description: 'Add up to three of the job\'s photos to a question. They print next to it in the report.' },
        { iconId: 'icon-certificate', title: 'Follows the Standards', description: 'The report follows the structure of PAS 79-1:2020 and, for housing, BS 9792:2025.' },
        { iconId: 'icon-maintenance-schedule', title: 'A Review-By Date', description: 'Every report carries the date it should be reviewed by, so your client can see when the next one is due.' },
        { iconId: 'icon-audit-trail', title: 'Issued Reports Stay the Same', description: 'A report keeps the questions and layout it was issued with, even if you change the template later.' }
    ],

    faq: [
        {
            question: 'Which plan includes fire risk assessments?',
            answer: 'Every plan, including Starter. Your own templates are included too.'
        },
        {
            question: 'Can I use my own questions?',
            answer: 'Yes. Edit a copy of Opscel\'s built-in questions or start from a blank template. You choose the sections, questions, help text, suggested answers and actions.'
        },
        {
            question: 'Which standards does the report follow?',
            answer: 'It follows the structure of PAS 79-1:2020, which covers premises other than housing, and BS 9792:2025, which covers housing.'
        },
        {
            question: 'If I change a template, do my old reports change?',
            answer: 'No. Each report takes its own copy of the questions when it is created. New reports use the updated template.'
        },
        {
            question: 'Does Opscel decide the level of risk?',
            answer: 'No. Opscel gives you the questions, the structure and the report. The answers, the ratings and the conclusions are the assessor\'s.'
        },
        {
            question: 'Is this the same as RAMS?',
            answer: 'No. A fire risk assessment is about your client\'s premises and the people in them. RAMS cover your own engineers and the work they are about to do. Opscel does both, and RAMS are on the Business plan.'
        }
    ],

    ctaText: 'Start free trial',
    ctaUrl: 'https://app.opscel.com/handler/sign-up'
};
