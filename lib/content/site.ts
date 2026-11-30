export const company = {
  legalName: "Life Plus Limited",
  established: 2014,
  phoneDisplay: "+254 768 823 257",
  phoneTel: "+254768823257",
  hotlineDisplay: "+254 771 144918",
  hotlineTel: "+254771144918",
  email: "info@lifeplus.co.ke",
  hours: "Mon–Fri 8:00–17:00",
  address: [
    "Intrade, Africa Place, Block B",
    "Kauria Close, off Muthangari Road",
    "Lavington, Nairobi",
  ],
  poBox: "P.O. Box 18172-00100 GPO, Nairobi",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Intrade+Africa+Place+Block+B+Kauria+Close+Lavington+Nairobi",
  whatsappHref: "https://wa.me/254768823257",
  vision: "To be the standard of excellence in health and safety in the region",
  mission:
    "To collaboratively improve the quality of life by enhancing health and safety practices.",
  values: ["Commitment", "Trust", "Excellence", "Care", "Collaboration"],
  summary:
    "Life Plus Limited is a boutique consultancy that specializes in emergency preparedness, response and safety management training. It was established in 2014 by highly experienced professionals who have worked for leading multinational professional services firms as well as leading medical institutions, emergency and safety firms. Delivery of high quality services remains the hallmark.",
  skillsHeading: "Skills for life",
  skillsCopy:
    "Because accidents happen... and preparedness could make all the difference.",
} as const;

export const mainNav = [
  { href: "/services", label: "Services" },
  { href: "/training", label: "Training" },
  { href: "/events", label: "Events" },
  { href: "/questions", label: "Questions" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const socialLinks = [
  { href: "https://www.facebook.com/lifeplusea", label: "Facebook" },
  { href: "https://twitter.com/LifeplusLimited", label: "X" },
  { href: "https://www.youtube.com/channel/UCFiUtNZ4Hj6ldmjve5nLSkQ", label: "YouTube" },
  { href: "https://www.linkedin.com/company/lifeplus-limited", label: "LinkedIn" },
  { href: "https://www.instagram.com/lifepluske/", label: "Instagram" },
] as const;

export const whyChooseUs = {
  intro:
    "Whether you're looking for a skill-based training or professional certification in health and safety, you'll find both in the exciting environment of Life Plus.",
  points: [
    "A wealth of experience, a reputation for excellence",
    "Knowledge is power",
    "Training conducted by certified experts",
    "Yes you can put it on your CV",
    "You could be the difference between life and death for someone",
  ],
} as const;

export const namedClients = [
  "UAP Old Mutual",
  "Prudential Life Assurance",
  "AON Minet Consulting Limited",
  "General Electric E.A.",
  "Spectre East Africa",
  "Air Kenya",
  "Kenya Medical Association",
  "Sunbird Business Service",
] as const;

export function levelLabel(level: string) {
  if (level === "advance") return "Advance";
  if (level === "beginner") return "Beginner";
  if (level === "intermediate") return "Intermediate";
  return level;
}
