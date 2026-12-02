export const site = {
  name: 'Safety Help',
  tagline: 'Study Smart. Succeed Safer.',
  title: 'Safety Help | NEBOSH GIC1 Paper & GIC2 Report Support',
  description:
    'Expert NEBOSH GIC1 open-book paper guidance, closing interview mock preparation, GIC2 practical risk assessment report feedback, and Gulf-style safety CVs.',
  phoneDisplay: '0327 8090456',
  phoneInternational: '+923278090456',
  whatsappNumber: '923278090456',
  email: 'support@safetyscript.pk',
  hours: '24/7 WhatsApp Support',
  whatsappMessage: 'Hello Safety Help, I would like more information on NEBOSH guidance.',
};

export const whatsappLink = (message = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://safetyhelp.online';
