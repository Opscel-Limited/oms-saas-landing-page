import { ITestimonial } from "@/types";

// Real, named customer quotes only, each approved by the customer.
// The homepage proof band (and the footer's "Testimonials" link) appears
// automatically once this has at least one entry. Example shape:
//
// {
//     name: 'Jane Doe',
//     role: 'Owner',
//     company: 'Doe Fire & Security Ltd',
//     accreditation: 'BAFE SP203-1',
//     message: 'What changed for them, in their own words.',
//     avatar: '/images/testimonial-jane-doe.webp',
// },
export const testimonials: ITestimonial[] = [];
