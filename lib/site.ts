export const site = {
  name: 'SafetyHelp',
  tagline: 'Study Smart. Succeed Safer.',
  title: 'SafetyHelp | NEBOSH GIC1 Paper & GIC2 Report Support',
  description:
    'Expert NEBOSH GIC1 open-book paper guidance, closing interview mock preparation, and GIC2 practical risk assessment report feedback in Pakistan & worldwide.',
  phoneDisplay: '0327 8090456',
  phoneInternational: '+923278090456',
  whatsappNumber: '923278090456',
  email: 'support@safetyscript.pk',
  hours: '24/7 WhatsApp Support',
  whatsappMessage: 'Hello SafetyHelp, I would like more information on NEBOSH guidance.',
};

export const whatsappLink = (message = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://safetyhelp.online';
