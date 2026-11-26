export const quizzes = [
  {
    slug: "basic-life-support-bls",
    title: "Basic Life Support (BLS)",
    summary: "Basic life support",
    courseSlug: "basic-life-support",
    courseTitle: "Basic Life Support",
    durationSeconds: 1500,
  },
  {
    slug: "first-aid-version-b",
    title: "First Aid version B",
    summary: "First aid course",
    courseSlug: "first-aid-course",
    courseTitle: "First Aid Course",
    durationSeconds: 1000,
  },
  {
    slug: "fire-safety",
    title: "Fire Safety",
    summary: "Fire safety questions",
    courseSlug: "fire-marshall-training",
    courseTitle: "Fire Marshall Training",
    durationSeconds: 1500,
  },
  {
    slug: "osh",
    title: "Occupational Health and Safety",
    summary: "Occupational health and safety",
    courseSlug: "occupational-health-safety",
    courseTitle: "Occupational Health & Safety",
    durationSeconds: 1500,
  },
] as const;

export function quizDurationLabel(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  if (rest === 0) return `${minutes} minutes`;
  return `${minutes} minutes ${rest} seconds`;
}

export const faqs = [
  {
    question: "Where is the office?",
    answer:
      "Intrade, Africa Place, Block B, Kauria Close, off Muthangari Road, Lavington, Nairobi. P.O. Box 18172-00100 GPO, Nairobi.",
  },
  {
    question: "How do we reach you, and when?",
    answer:
      "Call +254 768 823 257, or the hotline on +254 771 144918. Email info@lifeplus.co.ke. The office is open Monday to Friday, 8:00–17:00.",
  },
  {
    question: "What does Life Plus Limited do?",
    answer:
      "We are a boutique consultancy in emergency preparedness, response, and safety management training, established in 2014. We also consult on health and safety, including health and safety audits and environmental audits, plan business continuity and disaster recovery, supply safety and medical equipment, and provide rescue, ambulatory care, and home care.",
  },
  {
    question: "Which courses can I book, and what do they cost?",
    answer:
      "Occupational Health & Safety is an Advance course, 3 days, at $55. Advanced Cardiac Life Support (ACLS) is Advance, 3 days, at $220. Fire Marshall Training is Beginner, 2 days, listed at $75, with a course fee of Kshs 7,500 per participant. First Aid Course is Beginner, 2 days, at $45. Basic Life Support is Advance, at $80. Allow two days for Basic Life Support. Some listings show it as one day.",
  },
  {
    question: "How do I register for a course?",
    answer:
      "Use the registration form and choose the course. We confirm the place with you. Payment is arranged with the office, not on the form. The fee is on the course page.",
  },
  {
    question: "How do I ask for a quotation?",
    answer:
      "Use the quotation form. We quote consultancy, environmental audits, equipment, and emergency support for the brief you send. Course fees are on each course page.",
  },
  {
    question: "When is the next course, and can I take a quiz?",
    answer:
      "ACLS runs once every month over three full days. Ask us for the next date, or send preferred dates on the registration form. Most courses can also be held at your workplace. Practice quizzes for basic life support, first aid, fire safety, and occupational health and safety are for learners on those courses. Call the office if you want to sit one.",
  },
  {
    question: "Who accredits the training?",
    answer:
      "We are accredited by the Directorate of Occupational Safety and Health Services and the National Industrial Training Authority. Trainers are accredited by leading health and safety bodies. ACLS and BLS follow American Heart Association guidelines.",
  },
] as const;
