export interface ServiceItem {
  id: string;
  title: string;
  pricePrefix?: string;
  currency?: string;
  priceValue: string;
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
    pricePrefix: 'Only',
    currency: 'PKR',
    priceValue: '14,999',
    sentence: 'Guidance on scenario questions, answer structure and mock-paper practice.',
    image: '/images/service-ig1.jpg',
    color: '#087FE4', // Logo Blue
    iconType: 'book',
    buttonText: 'Enquire on WhatsApp',
    whatsappMessage: 'Hello Safety Help, I am interested in GIC1 Paper Support.',
  },
  {
    id: 'gic2-report-support',
    title: 'GIC2 Report Support',
    pricePrefix: 'Only',
    currency: 'PKR',
    priceValue: '9,999',
    sentence: 'Feedback on hazard identification, risk assessment and report structure.',
    image: '/images/service-ig2.jpg',
    color: '#10b981', // Emerald Green
    iconType: 'report',
    buttonText: 'Enquire on WhatsApp',
    whatsappMessage: 'Hello Safety Help, I am interested in GIC2 Report Support.',
  },
  {
    id: 'closing-interview',
    title: 'NEBOSH Closing Interview Guidance',
    priceValue: 'Free with GIC1 Paper Support',
    sentence: 'Mock interview practice and feedback on explaining your own assessment.',
    image: '/images/service-interview.jpg',
    color: '#0E2A47', // Deep Navy
    iconType: 'interview',
    buttonText: 'Enquire on WhatsApp',
    whatsappMessage: 'Hello Safety Help, I am interested in NEBOSH Closing Interview Guidance.',
  },
  {
    id: 'gulf-style-cv',
    title: 'Gulf Style Safety CVs',
    pricePrefix: 'Only',
    currency: 'PKR',
    priceValue: '999',
    sentence: 'CV writing and formatting for health and safety roles in the Gulf.',
    image: '/images/cta-safety-officer.jpg',
    color: '#087FE4', // Logo Blue
    iconType: 'document',
    buttonText: 'Enquire on WhatsApp',
    whatsappMessage: 'Hello Safety Help, I would like to enquire about the Gulf Style Safety CVs service.',
  },
];
