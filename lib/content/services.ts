export type ServiceContent = {
  slug: string;
  title: string;
  summary: string;
  paragraphs: string[];
  includes: string[];
  relatedCourseSlugs: string[];
  sortOrder: number;
};

export const services: ServiceContent[] = [
  {
    slug: "occupational-health-and-safety",
    title: "Occupational health and safety consultancy",
    summary:
      "Health and safety consulting and health and safety audits, for organisations that need clearer awareness, preparedness, and response.",
    paragraphs: [
      "We work with organisations on health and safety as one offer: consulting, training, safety and medical equipment, and emergency support. A consultancy brief can cover business continuity and disaster recovery planning, a health and safety audit, and an environmental audit.",
      "This page is the health and safety audit and advisory work. Environmental audit and disaster preparedness are set out on their own pages. The Occupational Health & Safety course is a workplace first aid programme. Its syllabus is first aid, separate from an audit.",
      "We help people and organisations notice safety risks, prepare for what can arise, and respond when it does. Prevention is better than cure. The aim is to move an organisation further up the safety chain.",
      "There is no standard fee list for consultancy. Tell us the site and the brief, and we will quote the work.",
    ],
    includes: [
      "Health and safety audit",
      "Advice for teams whose work is not limited to a traditional office",
      "A collaborative, customised way of working with you",
      "Advisors who also work as OHS auditors and fire risk assessors",
    ],
    relatedCourseSlugs: ["occupational-health-safety"],
    sortOrder: 1,
  },
  {
    slug: "environmental-audits",
    title: "Environmental audits",
    summary: "Environmental audits as part of our health and safety consultancy.",
    paragraphs: [
      "An environmental audit sits with health and safety audit and with business continuity and disaster recovery planning.",
      "Our health and safety advisors include an environmental risk assessor. Tell us the site or the organisation and we will quote the audit.",
    ],
    includes: ["Environmental audit", "Environmental risk assessment"],
    relatedCourseSlugs: [],
    sortOrder: 2,
  },
  {
    slug: "disaster-preparedness",
    title: "Disaster preparedness",
    summary:
      "Business continuity and disaster recovery planning, with fire and disaster response training.",
    paragraphs: [
      "The work is awareness, preparedness, and a response that arrives on time. That includes people working away from a traditional office, and risks such as viral outbreaks.",
      "Consultancy covers business continuity and disaster recovery planning. Training covers fire and disaster response. Fire Marshall Training is the course for that training.",
      "Consultancy is quoted for the brief. Fire Marshall Training has its own course fee.",
    ],
    includes: [
      "Business continuity planning",
      "Disaster recovery planning",
      "Fire and disaster response training",
    ],
    relatedCourseSlugs: ["fire-marshall-training"],
    sortOrder: 3,
  },
  {
    slug: "emergency-response-training",
    title: "Emergency response training",
    summary:
      "Occupational safety and health, first aid, ACLS, BLS, fire and disaster response, and basic counselling support.",
    paragraphs: [
      "Life Plus Limited is a boutique consultancy in emergency preparedness, response, and safety management training. We were established in 2014.",
      "Training covers occupational safety and health, first aid, ACLS, BLS, fire and disaster response, and basic counselling support. Five courses are open for booking, each with a level, a duration, and a fee.",
      "Basic counselling support can be included in a training brief. Ask for it when you request a quotation.",
      "Trainers are accredited by leading health and safety bodies. Certified trainers are also practising medics and first responders.",
    ],
    includes: [
      "Occupational safety and health",
      "First aid",
      "Advanced cardiac life support (ACLS)",
      "Basic life support (BLS)",
      "Fire and disaster response",
      "Basic counselling support",
    ],
    relatedCourseSlugs: [
      "occupational-health-safety",
      "advanced-cardiac-life-support-acls",
      "fire-marshall-training",
      "first-aid-course",
      "basic-life-support",
    ],
    sortOrder: 4,
  },
  {
    slug: "medical-equipment",
    title: "Medical equipment solutions",
    summary: "Safety equipment, monitors, defibrillators, and ICU equipment.",
    paragraphs: [
      "We supply safety and medical equipment: safety equipment, monitors, defibrillators, and ICU equipment.",
      "Tell us the item or the set you need and we will quote it.",
    ],
    includes: ["Safety equipment", "Monitors", "Defibrillators", "ICU equipment"],
    relatedCourseSlugs: [],
    sortOrder: 5,
  },
  {
    slug: "emergency-medical-support",
    title: "Emergency and support medical services",
    summary: "Rescue services, ambulatory care, and home care.",
    paragraphs: [
      "Rescue services, ambulatory care, and home care are part of our emergency and support medical services.",
      "Tell us what you need and where, and we will quote the support.",
    ],
    includes: ["Rescue services", "Ambulatory care", "Home care"],
    relatedCourseSlugs: [],
    sortOrder: 6,
  },
];

export function serviceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
