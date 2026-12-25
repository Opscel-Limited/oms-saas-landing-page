import { IFeatureDetail } from '@/types';

export const certificatesDetail: IFeatureDetail = {
    slug: 'certificates',
    title: 'Certificates Filled In on Site and Checked Before They Go',
    subtitle: 'Opscel Compliance Certificate System',
    metaTitle: 'Fire Alarm and Electrical Certificate Software',
    metaDescription: 'Fill in BS 5839-1 fire alarm, BS 5266-1 emergency lighting and BS 7671 electrical certificates on site, checked before they are issued. Try it free for 30 days.',
    heroDescription: 'Your engineers fill in the certificate on site, from the job\'s own details. Opscel looks up Zs limits for breakers, flags readings outside the limits, and won\'t issue a certificate with a signature missing. Once it is issued, it is locked.',
    iconId: 'icon-compliance-shield',
    screenshotImage: '/images/features/certificates/certificates-hero-mockup.svg',

    sections: [
        {
            eyebrow: 'Immutable Once Issued',
            title: 'Draft, Completed, Issued — Then It Can\'t Be Touched',
            description: 'A certificate moves through a fixed lifecycle: Draft while the engineer records results, Completed once every required field and signature is present, then Issued — which locks it for good and assigns the permanent certificate number. From there, the only paths are Voided (with a written reason kept permanently) or Superseded by a linked replacement. The original record is never edited or deleted.',
            imageSrc: '/images/features/certificates/certificate-status-workflow.svg',
            imageAlt: 'Certificate status workflow diagram: Draft moves to Completed, then to Issued, which is immutable. From Issued, a certificate can be Voided with a stored reason or Superseded by a linked replacement certificate.',
            imageWidth: 1040,
            imageHeight: 480,
            bullets: [
                'Issued certificates are locked — no field, reading or signature can be changed',
                'Voiding requires a written reason, stored permanently against the record',
                'Superseding issues a new certificate and links it back to the one it replaces'
            ]
        }
    ],

    featureHighlights: [
        {
            iconId: 'icon-compliance-shield',
            title: 'BS 7671 Zs Auto-Lookup & Validation',
            description: 'Engineer enters a Zs reading for a circuit. For circuit-breakers and RCBOs, Opscel looks up the maximum Zs in BS 7671 Table 41.3, applies the 0.8 correction and shows how the reading compares. For fuses you enter the limit yourself.'
        },
        {
            iconId: 'icon-deficiency-log',
            title: 'Catches Mistakes Before You Issue',
            description: 'An EIC can\'t be issued with incorrect polarity, an unfinished schedule or a missing signature. A Minor Works certificate is blocked if insulation resistance is under 1MΩ or Zs is over the limit. Any C1 or C2 makes an EICR Unsatisfactory. Other readings outside the limits are flagged for the engineer to decide.'
        },
        {
            iconId: 'icon-activity-log',
            title: 'Immutable Audit Trail',
            description: 'Every certificate tracks who changed status, when, and why. Voiding requires written reason (stored permanently). Can\'t delete, only void. Superseding creates linked chain. For legal/insurance: complete chain of custody proving what was tested, by whom, and when.'
        },
        {
            iconId: 'icon-signature',
            title: 'GPS-Tagged Digital Signatures with Forensic Evidence',
            description: 'Captures GPS coordinates (proves engineer on-site), IP address, exact timestamp, device info, signature image. BS 7671 EIC requires 3 signatures (Designer, Constructor, Inspector)—system enforces all three before issue. Dispute-proof documentation.'
        },
        {
            iconId: 'icon-deficiency-log',
            title: 'Observation-to-Remediation Tracking',
            description: 'EICR C2 observation recorded → office clicks Create Quote on it → pre-filled remedial quote, linked back to the observation → accepted quote converted to a job → observation marked remediated. Track each observation from discovery through completion. Prove to insurers/regulators you followed up.'
        },
        {
            iconId: 'icon-smart-customer',
            title: 'Customer Acknowledgment Portal',
            description: 'Secure token-based access (no login needed). Customer views certificate, downloads PDF, digitally acknowledges receipt. Timestamp of viewing/acknowledging tracked in database. Can\'t claim "never received cert"—you have proof they viewed it on [date].'
        },
        {
            iconId: 'icon-job-workflow',
            title: 'Job → Certificate Auto-Population',
            description: 'Customer details, site address, equipment serial numbers, contractor credentials—all pre-filled from job record. Engineers start 50% done. No double data entry between job management and certificates.'
        },
        {
            iconId: 'icon-compliance-shield',
            title: '18 Certificate Types, All Standards-Compliant',
            description: 'Electrical: EIC, EICR, Minor Works, PAT Test (BS 7671:2018+A4:2026, IET Code 5th Ed). Fire Safety: Fire Alarm Service, Commissioning, Modification, Installation, Design, Acceptance, Verification (BS 5839-1:2025), Emergency Lighting (BS 5266-1:2025), Extinguisher Service (BS 5306-3:2017), Cable Test Readings (supporting document), EVC Commissioning (BS 5839-9:2021), Fire Risk Assessment Certificate of Conformity (BAFE SP205). Low Carbon: Solar PV Commissioning (BS EN 62446-1:2016, MCS). Security: Security System Handover Certificate (PD 6662, BS EN 50131-1, BS EN 62676-4, BS EN 60839-11). Every certificate type matches official model forms.'
        },
        {
            iconId: 'icon-compliance-shield',
            title: 'Complete BAFE SP203-1 Documentation Trail',
            description: 'All five BS 5839-1:2025 modular fire alarm certificates—Design, Installation, Commissioning, Acceptance, Verification—plus Servicing, so a BAFE-certificated fire company runs an entire project\'s paperwork in one system. Your BAFE SP203 registration pre-fills onto every certificate, and Acceptance enforces the accepting client\'s counter-signature before it can be issued.'
        },
        {
            iconId: 'icon-maintenance-schedule',
            title: 'The Next Visit, Already Booked In',
            description: 'Fire alarm service every six months? Put it on a service contract and Opscel creates the next draft job before it\'s due. For fire risk assessments, your office gets an email 30 days before the review date.'
        },
        {
            iconId: 'icon-signature',
            title: 'Multi-Party Signature Enforcement',
            description: 'BS 7671 certificates require Designer, Constructor, Inspector signatures. System won\'t allow issue without all required parties signing. Each signature captures GPS, timestamp, device. Complete accountability for who certified what.'
        }
    ],

    howItWorksSteps: [
        {
            stepNumber: 1,
            title: 'Job Complete, Certificate Pre-Filled',
            description: 'Mark job complete. Create certificate—customer details, site address, equipment serial numbers, contractor credentials all auto-populate from job record. Engineers start 50% done.'
        },
        {
            stepNumber: 2,
            title: 'Enter Test Results with Auto-Validation',
            description: 'Add circuits with Zs, IR, RCD trip times. Opscel looks up the maximum Zs for breakers and RCBOs, applies the temperature correction and suggests a pass or fail. Fire alarm certificates work out the false alarm rate. A solar PV certificate can\'t be issued until every string test has passed.'
        },
        {
            stepNumber: 3,
            title: 'Record Observations (EICR)',
            description: 'Found C1/C2 observations? Record each one on the EICR with its code, location and remedial action. The EICR can\'t be issued as "Satisfactory" with C1/C2 present. The office can open a pre-filled remedial quote from any observation in one click. Track the remediation job to completion.'
        },
        {
            stepNumber: 4,
            title: 'Sign with GPS-Tagged Signatures',
            description: 'Add required signatures (Designer, Constructor, Inspector for BS 7671 certs). Each signature captures GPS coordinates, IP address, timestamp, device info. System validates all required fields complete before allowing issue. Certificate number auto-assigned.'
        },
        {
            stepNumber: 5,
            title: 'Customer Portal Delivery & Acknowledgment',
            description: 'Share secure portal link (no login needed). Customer views certificate, downloads PDF, digitally acknowledges receipt. System tracks viewing/acknowledgment timestamps. Complete proof of delivery for disputes.'
        }
    ],

    personaBenefits: [
        {
            persona: 'Business Owners',
            benefits: [
                'Reduce liability—missing signatures stop a certificate, and out-of-limit readings are flagged before it is issued',
                'Prove compliance—complete audit trail with GPS-tagged signatures for insurance claims and HSE investigations',
                'Save time—auto-populate certificates from job data, no double entry',
                'Track remediation - each C1/C2 observation can be quoted in one click and marked remediated, so none fall through the cracks',
                'Customer acknowledgment proof—can\'t claim "never received cert", you have timestamp evidence',
                'Unified platform—CRM + Jobs + Compliance certs in one system, not three separate tools'
            ]
        },
        {
            persona: 'Compliance Officers',
            benefits: [
                'Checks before issue—missing signatures and required fields block a certificate, and out-of-limit readings are flagged',
                'Audit-ready—every certificate has status history showing who created/edited/issued/voided and when',
                'Immutable records—voiding requires written reason, can\'t delete certificates, complete chain of custody',
                'Multi-party signatures—BS 7671 certs enforce Designer/Constructor/Inspector signatures with GPS/timestamp',
                'Customer portal tracking—digital acknowledgment with viewing timestamps for proof of delivery',
                'Repeat visits—put regular services on a service contract and Opscel creates each draft job before it\'s due'
            ]
        },
        {
            persona: 'Field Engineers',
            benefits: [
                'Auto-lookups—maximum Zs for breakers and RCBOs is looked up by type and rating',
                'Pass/fail guidance—enter a Zs reading and see it against the corrected limit for that device',
                'Mobile-first—complete certificates on-site from tablet/phone, no evening paperwork',
                'Draft mode—save partial work, complete later, no lost data if signal drops',
                'GPS signatures—sign on-site, GPS proves you were there, dispute-proof documentation',
                'Observations to quotes - record a C2 for the faulty RCD on the EICR, and the office can raise a pre-filled remedial quote from it in one click'
            ]
        }
    ],

    stats: [
        {
            value: '9 standards',
            label: 'BS 7671, BS 5839-1, BS 5839-9, BS 5266-1, BS 5306-3, IET CoP, BS EN 62446-1, MCS, PD 6662 covered'
        },
        {
            value: 'GPS+IP+Time',
            label: 'Forensic evidence captured per signature—proves engineer on-site'
        },
        {
            value: 'Immutable',
            label: 'Audit trail—can\'t delete certs, voiding requires written reason, complete chain of custody'
        }
    ],

    comparison: [
        {
            feature: 'BS 7671 maximum Zs lookup with temperature correction',
            opscel: true,
            others: 'No'
        },
        {
            feature: 'Checks for gaps and out-of-limit readings before issue',
            opscel: true,
            others: 'Some'
        },
        {
            feature: 'Job → Certificate auto-fill (no double entry)',
            opscel: true,
            others: 'No'
        },
        {
            feature: 'Multi-party signatures (Designer/Constructor/Inspector)',
            opscel: true,
            others: 'Some'
        },
        {
            feature: 'GPS-tagged signatures (forensic evidence)',
            opscel: true,
            others: 'No'
        },
        {
            feature: 'Immutable audit trail (can\'t delete, voiding requires reason)',
            opscel: true,
            others: 'Some'
        },
        {
            feature: 'EICR observation → quote → job → remediated tracking',
            opscel: true,
            others: 'No'
        },
        {
            feature: 'Customer acknowledgment portal (proof of delivery)',
            opscel: true,
            others: 'Some'
        },
        {
            feature: 'CRM + Jobs + Certs unified (not 3 separate tools)',
            opscel: true,
            others: 'No'
        }
    ],

    faq: [
        {
            question: 'Can I use Opscel certificates if I am with BAFE or NICEIC?',
            answer: 'Electrical certificates follow the BS 7671 model forms and fire alarm certificates follow the BS 5839-1:2025 ones. Your BAFE, NICEIC or other scheme number is saved once and filled in for you. These are Opscel\'s own certificates, not forms issued by those bodies, so check with yours if it asks you to use its own.'
        },
        {
            question: 'How does BS 7671 Zs auto-lookup work?',
            answer: 'When you enter a Zs reading for a circuit, For circuit-breakers and RCBOs, Opscel looks up the maximum in BS 7671 Table 41.3 by type and rating, then applies the 0.8 correction for testing at normal temperature. A 32A Type B has a limit of 1.37Ω, so 1.10Ω after the correction. For fuses, you enter the limit from Table 41.2 yourself. You still decide the result: always check it against your copy of BS 7671.'
        },
        {
            question: 'What does Opscel check before a certificate is issued?',
            answer: 'Some things block it and some are flagged. Blocked: a missing signature, an EIC with incorrect polarity or an unfinished schedule of inspections, a Minor Works certificate with insulation resistance under 1MΩ or Zs over the limit, and a solar PV certificate with a failed string test. Flagged, for the engineer to decide: Zs over the limit on an EIC or EICR, and blanks such as the false alarm count on a fire alarm service certificate. The EICR outcome is set from its codes: any C1 or C2 makes it Unsatisfactory. The person who signs is still responsible for the result.'
        },
        {
            question: 'What forensic evidence is captured with digital signatures?',
            answer: 'Every signature captures: GPS coordinates (proves engineer was on-site), IP address (network evidence), exact timestamp (when signed), device info (which phone/tablet), signature image (visual confirmation). For BS 7671 certificates requiring 3 signatures (Designer, Constructor, Inspector), each party\'s signature captures all this data. In disputes or insurance claims, you have complete proof of who signed what, where they were, and when it happened.'
        },
        {
            question: 'Can customers claim they never received a certificate?',
            answer: 'No. Customer portal tracks digital acknowledgment with timestamps. You send secure link (no login needed), customer views certificate, downloads PDF, and digitally acknowledges receipt. System stores: date/time they viewed certificate, date/time they acknowledged, IP address, device used. You have complete proof of delivery. If customer claims "never received", you show them viewing timestamp and acknowledgment record.'
        },
        {
            question: 'How does remediation tracking work for EICRs?',
            answer: 'EICR inspection finds a C2 (e.g., faulty RCD). Record it as an observation on the EICR with its location and remedial action. The EICR can\'t be issued as "Satisfactory" with C1/C2 present. From the observation, the office clicks Create Quote to open a remedial quote pre-filled with the observation details, and once saved the observation shows as Quoted. Customer accepts, the quote converts to a job for the remedial work, and the engineer issues a Minor Works certificate for it. Mark the observation remediated when the work is done. Quotes are never raised automatically - the office stays in control of what goes to the customer. Job defects (Observation, Minor, Major, Critical) are a separate record from EICR observation codes; see the Defects feature for how those turn into remedial quotes.'
        },
        {
            question: 'What happens if I need to void a certificate?',
            answer: 'Voiding requires written reason (stored permanently in database). Original certificate retained with clear "VOIDED" status—can\'t delete, only void. If you issue superseding certificate, system creates linked chain showing original → voided → replacement. Complete chain of custody for audits. Status history tracks who voided it, when, why, from which IP/device. Maintains compliance with record-keeping requirements while preventing voided certificate from being used.'
        }
    ],

    ctaText: 'Start free trial',
    ctaUrl: 'https://app.opscel.com/handler/sign-up'
};
