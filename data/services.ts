export interface ServiceItem {
  id: string;
  title: string;
  fee: string;
  sentence: string;
  image: string;
  color: string;
  iconType: 'book' | 'report' | 'interview' | 'document';
  buttonText: string;
  whatsappMessage: string;
}

export const services: ServiceItem[] = [
  {
    id: 'gic1-paper-support',
    title: 'GIC1 Paper Support',
    fee: 'Starting from PKR 15,000',
    sentence: 'Guidance on scenario questions, answer structure and mock-paper practice.',
    image: '/images/service-ig1.jpg',
    color: '#0284c7', // Sky Blue
    iconType: 'book',
    buttonText: 'Enquire on WhatsApp ↗',
    whatsappMessage: 'Hello SafetyHelp, I am interested in GIC1 Paper Support.',
  },
  {
    id: 'gic2-report-support',
    title: 'GIC2 Report Support',
    fee: 'Starting from PKR 10,000',
    sentence: 'Feedback on hazard identification, risk assessment and report structure.',
    image: '/images/service-ig2.jpg',
    color: '#10b981', // Emerald Green
    iconType: 'report',
    buttonText: 'Enquire on WhatsApp ↗',
    whatsappMessage: 'Hello SafetyHelp, I am interested in GIC2 Report Support.',
  },
  {
    id: 'closing-interview',
    title: 'NEBOSH Closing Interview Guidance',
    fee: 'Free with GIC1 or GIC2 support',
    sentence: 'Mock interview practice and feedback on explaining your own assessment.',
    image: '/images/service-interview.jpg',
    color: '#f97316', // Orange
    iconType: 'interview',
    buttonText: 'Enquire on WhatsApp ↗',
    whatsappMessage: 'Hello SafetyHelp, I am interested in NEBOSH Closing Interview Guidance.',
  },
  {
    id: 'gulf-style-cv',
    title: 'Gulf Style Safety CVs',
    fee: 'Request a Quote',
    sentence: 'CV writing and formatting for health and safety roles in the Gulf.',
    image: '/images/cta-safety-officer.jpg',
    color: '#8b5cf6', // Purple
    iconType: 'document',
    buttonText: 'Request a Quote ↗',
    whatsappMessage: 'Hello SafetyHelp, I would like to request a quote for Gulf Style Safety CVs.',
  },
];
