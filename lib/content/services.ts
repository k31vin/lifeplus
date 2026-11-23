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
      "The company profile describes an integrated health and safety offer: consulting, training, safety and medical equipment, and emergency support services. Consultancy in that profile covers business continuity and disaster recovery planning, health and safety audit, and environmental audit.",
      "This page is the health and safety audit and advisory work. Environmental audit and disaster preparedness are described on their own pages, using the same profile. The published course titled Occupational Health & Safety is a workplace first aid programme. Its syllabus is first aid, not an audit method.",
      "Life Plus aims to help individuals and organisations raise their awareness of safety matters, prepare for issues that arise, and respond effectively. The profile’s own line is that prevention is better than cure, and that the goal is to move organisations up the safety chain.",
      "The profile does not publish a fee schedule for consultancy. A quotation is how a specific audit or advisory brief is scoped.",
    ],
    includes: [
      "Health and safety audit",
      "Advisory support where work is not limited to a traditional office",
      "A collaborative, customised delivery style, as the profile describes it",
      "Advisors whose published roles include OHS auditor and fire risk assessor",
    ],
    relatedCourseSlugs: ["occupational-health-safety"],
    sortOrder: 1,
  },
  {
    slug: "environmental-audits",
    title: "Environmental audits",
    summary:
      "Environmental audit, named in the company profile as part of health and safety consultancy.",
    paragraphs: [
      "Environmental audit is listed in the company profile with health and safety audit and business continuity / disaster recovery planning.",
      "The named health and safety advisor’s roles include environmental risk assessor. The profile does not publish a method, a statutory schedule, or a price for an environmental audit.",
      "Tell us the site or organisation and we will treat it as a quotation request.",
    ],
    includes: [
      "Environmental audit",
      "Environmental risk assessment, named among the lead advisor roles",
    ],
    relatedCourseSlugs: [],
    sortOrder: 2,
  },
  {
    slug: "disaster-preparedness",
    title: "Disaster preparedness",
    summary:
      "Business continuity and disaster recovery planning, with fire and disaster response training.",
    paragraphs: [
      "The company profile frames the work as awareness, preparedness, and a timely response, including where people are outside a traditional office and where risks include viral outbreaks.",
      "The consultancy line names business continuity and disaster recovery planning. The training line names fire and disaster response. The published Fire Marshall Training course is the course page that matches that training.",
      "No consultancy fee is published. The Fire Marshall course page publishes its own listed price.",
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
      "Life Plus Limited describes itself as a boutique consultancy specialising in emergency preparedness, response, and safety management training. It was established in 2014.",
      "The company profile lists training as occupational safety and health, first aid, ACLS, BLS, fire and disaster response, and basic counselling support. The public course list publishes five programmes, with a level, a duration, and a price.",
      "Basic counselling support is named in the profile. It does not have its own published course page or fee.",
      "The profile says trainers are accredited by top bodies in health and safety, and that certified trainers are also practicing medics and first responders.",
    ],
    includes: [
      "Occupational safety and health",
      "First aid",
      "Advanced cardiac life support (ACLS)",
      "Basic life support (BLS)",
      "Fire and disaster response",
      "Basic counselling support, named in the profile without a published course page",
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
    summary:
      "Safety equipment, monitors, defibrillators, and ICU equipment.",
    paragraphs: [
      "The company profile lists safety and medical equipment as its own line: safety equipment, monitors, defibrillators, and ICU equipment.",
      "Neither the public website nor the profile publishes a product catalogue, specifications, or prices. A quotation is the way to ask for a particular item or set of equipment.",
    ],
    includes: [
      "Safety equipment",
      "Monitors",
      "Defibrillators",
      "ICU equipment",
    ],
    relatedCourseSlugs: [],
    sortOrder: 5,
  },
  {
    slug: "emergency-medical-support",
    title: "Emergency and support medical services",
    summary: "Rescue services, ambulatory care, and home care.",
    paragraphs: [
      "The company profile groups rescue services, ambulatory care, and home care as emergency and other support medical services.",
      "The public course list includes a Rescue Services category. No course is published in that category. No fee is published for rescue, ambulatory care, or home care.",
    ],
    includes: ["Rescue services", "Ambulatory care", "Home care"],
    relatedCourseSlugs: [],
    sortOrder: 6,
  },
];

export function serviceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
