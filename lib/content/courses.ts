import type { CourseCategory, CourseLevel, CourseSection } from "./types";

export const courseLevels: { value: CourseLevel | ""; label: string }[] = [
  { value: "", label: "All levels" },
  { value: "advance", label: "Advance" },
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
];

export const courseCategories: { value: CourseCategory | ""; label: string }[] = [
  { value: "", label: "All categories" },
  { value: "Medical Programs", label: "Medical Programs" },
  { value: "Health & Safety Programs", label: "Health & Safety Programs" },
  { value: "Rescue Services", label: "Rescue Services" },
  { value: "General", label: "General" },
];

export type CourseContent = {
  slug: string;
  title: string;
  shortDescription: string;
  category: CourseCategory;
  level: CourseLevel;
  durationLabel: string;
  priceLabel: string;
  notes: string[];
  sections: CourseSection[];
  relatedServiceSlugs: string[];
  quizTitle: string | null;
  quizSeconds: number | null;
  sortOrder: number;
};

const firstAidAims = [
  "Assess emergency situations and carry out appropriate action, including informing the emergency services.",
  "Carry out artificial ventilation and chest compressions.",
  "Place a casualty into the recovery position and know when to use it.",
  "Clear an obstructed airway.",
  "Control severe bleeding.",
  "Recognise and treat shock.",
  "Understand what a first aid kit needs, and how to report accidents in the workplace.",
  "Recognise and treat major illnesses.",
  "Deal with burns and scalds.",
  "Recognise and treat fractures.",
  "Carry out the duties of a first aider in a safe and approved manner, with no risk to self or a third party.",
];

const firstAidContent = [
  "Assessing the casualty and the situation",
  "The unconscious casualty",
  "Cardiopulmonary resuscitation (CPR)",
  "Head injuries",
  "Choking and asthma",
  "Severe bleeding",
  "Shock",
  "The first aid kit and reporting procedures",
  "Heart attack, seizures, and diabetes",
  "Burns and scalds",
  "Fractures",
];

export const courses: CourseContent[] = [
  {
    slug: "occupational-health-safety",
    title: "Occupational Health & Safety",
    shortDescription:
      "This course is designed for anyone involved in a workplace, whether employer or employee, who is required to provide first aid in accordance with the Health and Safety (First Aid) Regulations 1981.",
    category: "Health & Safety Programs",
    level: "advance",
    durationLabel: "3 days",
    priceLabel: "$55",
    notes: [
      "The public course page lists the level as Advance and the price as $55.",
      "The same page says the programme totals 18 hours and must be completed within 9 weeks, usually over 3 consecutive days or one day a week for three weeks.",
      "The published syllabus is a workplace first aid programme. It is a different offer from the health and safety audit work described in the company profile.",
    ],
    sections: [
      {
        heading: "Duration",
        paragraphs: [
          "The course totals 18 hours and must be completed within 9 weeks. It is usually delivered over 3 consecutive days, or one day a week over three weeks.",
        ],
      },
      {
        heading: "Venue",
        paragraphs: ["Training is undertaken at client-specific locations, nationwide."],
      },
      {
        heading: "Aims",
        paragraphs: ["At the end of this course, delegates will be able to:"],
        items: firstAidAims,
      },
      { heading: "Course content", items: firstAidContent },
      {
        heading: "Who it is for",
        paragraphs: [
          "Anyone involved in a workplace, employer or employee, who is required to provide first aid in accordance with the Health and Safety (First Aid) Regulations 1981.",
        ],
      },
      {
        heading: "Before the course",
        paragraphs: [
          "The course has theory and practical work. Delegates need clothing suitable for floor-based tasks such as CPR.",
        ],
      },
      {
        heading: "Certification",
        paragraphs: [
          "Delegates who complete the course, including the practical assessments, receive an AAR Healthcare certificate valid for 1 year.",
        ],
      },
    ],
    relatedServiceSlugs: [
      "occupational-health-and-safety",
      "emergency-response-training",
    ],
    quizTitle: "Occupational Health and Safety",
    quizSeconds: 1500,
    sortOrder: 1,
  },
  {
    slug: "advanced-cardiac-life-support-acls",
    title: "Advanced Cardiac Life Support (ACLS)",
    shortDescription:
      "For healthcare providers who want to perform BLS and ACLS skills, read and interpret ECGs, and understand ACLS pharmacology, and who regularly lead or take part in the emergency assessment and treatment of prearrest patients.",
    category: "Medical Programs",
    level: "advance",
    durationLabel: "3 days",
    priceLabel: "$220",
    notes: [
      "The public course page lists the level as Advance and the price as $220.",
      "The page says ACLS is conducted once every month, over 3 full days, and that the certificate is valid for 3 years.",
      "The short description on the live page is cut off at “prearres”. The sentence above completes that word as prearrest.",
    ],
    sections: [
      {
        heading: "Core course content",
        items: [
          "Latest American Heart Association guidelines for cardiopulmonary resuscitation and ECC",
          "Use of a manual and automated external defibrillator",
          "Airway management",
          "Management of stroke",
          "Introduction to ECG",
          "Management of acute coronary syndrome",
          "Recognition of ECG rhythms",
          "Related pharmacology",
          "Bradycardia",
          "Effective communication as a member and leader of a resuscitation team",
          "Tachycardia",
          "Ventricular rhythms",
        ],
      },
      {
        heading: "How it runs",
        paragraphs: [
          "The programme presents 10 interactive hospital-based cases to teach ACLS knowledge, building on BLS for healthcare providers and on continuous, high-quality CPR.",
          "Providers practise treating adult victims of cardiac arrest or other cardiopulmonary emergencies, and earn an ACLS certificate of completion for the healthcare providers course.",
          "ACLS is conducted once every month and takes 3 full days with experienced instructors. The page says the course uses American Heart Association (AHA) guidelines. Certificate validity is 3 years, and the course fee is $220.",
        ],
      },
    ],
    relatedServiceSlugs: ["emergency-response-training"],
    quizTitle: null,
    quizSeconds: null,
    sortOrder: 2,
  },
  {
    slug: "fire-marshall-training",
    title: "Fire Marshall Training",
    shortDescription:
      "Training for a selected group of people on how to lead and manage others in a fire emergency at the workplace.",
    category: "Health & Safety Programs",
    level: "beginner",
    durationLabel: "2 days",
    priceLabel: "$75",
    notes: [
      "The course list shows a price of $75.",
      "The course text also states a discounted fee of Kshs 7,500 per participant for the whole course. That fee is said to cover participant resource material, learning aids, and writing material.",
    ],
    sections: [
      {
        heading: "How it runs",
        paragraphs: [
          "The course takes at least 24 hours (2 days). Employees are selected from various departments to be team leaders and to train others in what must be done in case of fire.",
          "The page says the principles are taught through guided practical examples, including firefighting. Training is conducted in groups of 30 participants at the client’s venue.",
        ],
      },
      {
        heading: "Course content",
        items: [
          "Statutory requirements",
          "Fire chemistry",
          "Classes of fire",
          "Fire spread",
          "Fire hazards at the workplace",
          "Firefighting equipment",
          "Fixed firefighting installations",
          "Portable firefighting appliances",
          "Fire warden and fire marshal management",
          "Responsibilities",
        ],
      },
      {
        heading: "Fee stated on the course page",
        paragraphs: [
          "The page states a discounted fee of Kshs 7,500 per participant for the entire course. It says the fee covers participant resource material and learning aids, and participant writing material. The same page’s price field shows $75.",
        ],
      },
    ],
    relatedServiceSlugs: ["disaster-preparedness", "emergency-response-training"],
    quizTitle: "Fire Safety",
    quizSeconds: 1500,
    sortOrder: 3,
  },
  {
    slug: "first-aid-course",
    title: "First Aid Course",
    shortDescription:
      "For an existing first aider, with a valid qualification, who wishes to re-qualify in accordance with the Health and Safety (First Aid) Regulations 1981.",
    category: "Health & Safety Programs",
    level: "beginner",
    durationLabel: "2 days",
    priceLabel: "$45",
    notes: [
      "The public course page lists the level as Beginner and the price as $45.",
      "This is described as a re-qualification course, not a first attendance.",
    ],
    sections: [
      {
        heading: "Duration and venue",
        paragraphs: [
          "A 2 day course, delivered over 2 consecutive days or one day a week over 2 weeks.",
          "Locations nationwide and at client-specific venues.",
        ],
      },
      {
        heading: "Aims",
        paragraphs: ["At the end of this course, delegates will be able to:"],
        items: firstAidAims,
      },
      { heading: "Course content", items: firstAidContent },
      {
        heading: "Who it is for",
        paragraphs: [
          "Any existing first aider, with a valid qualification, who wishes to re-qualify in accordance with the Health and Safety (First Aid) Regulations 1981.",
        ],
      },
      {
        heading: "Before the course",
        paragraphs: [
          "The course has theory and practical work. Delegates need clothing suitable for floor-based tasks such as CPR.",
        ],
      },
      {
        heading: "Certification",
        paragraphs: [
          "Delegates who complete this re-certification, including the practical assessments, receive a Life Plus certificate valid for a further 2 years. The page recommends that first aiders undertake a 3-hour refresher annually.",
        ],
      },
    ],
    relatedServiceSlugs: ["emergency-response-training"],
    quizTitle: "First Aid version B",
    quizSeconds: 1000,
    sortOrder: 4,
  },
  {
    slug: "basic-life-support",
    title: "Basic Life Support",
    shortDescription:
      "For healthcare professionals who need to recognise several life-threatening emergencies, provide CPR, use an AED, and relieve choking in a safe, timely, and effective way.",
    category: "Medical Programs",
    level: "advance",
    durationLabel: "1 day",
    priceLabel: "$80",
    notes: [
      "The course list shows 1 day and Advance. The price field shows $80.",
      "The course description says the duration is 2 days and the cost is $80.",
      "The page names the teacher as Life Plus Team.",
      "A lesson titled Introduction is listed with a duration of 00:01:00.",
      "The page lists every weekday and weekend as “Whole Day”. That reads as an unset timetable, so it is not shown here as a schedule.",
    ],
    sections: [
      {
        heading: "What it covers",
        paragraphs: [
          "Designed to give a wide variety of healthcare professionals the ability to recognise several life-threatening emergencies, provide CPR, use an AED, and relieve choking in a safe, timely, and effective manner.",
          "The course is tailored to providers working in the field. Scenarios are modelled on real situations they may face.",
          "It is described as video-based, for consistency, and instructor-led, with a hands-on class format to reinforce skill.",
        ],
      },
      {
        heading: "Modules listed on the course page",
        items: [
          "Prudent heart living",
          "CPR with an advanced airway",
          "AHA guidelines for CPR and ECC",
          "Bag-mask techniques for adults, children, and infants",
          "Critical concepts of high-quality CPR",
          "Skill stations",
          "The American Heart Association chain of survival",
          "Theory exam assessments",
          "1-rescuer CPR and AED for adult, child, and infants",
          "Skill assessment",
          "2-rescuer CPR and AED for adults, child, and infants",
          "Certification",
          "Difference between adult, child, and infant",
        ],
      },
      {
        heading: "Who it is for",
        paragraphs: [
          "Primary: prehospital and emergency care professionals, including emergency medical technicians, police officers, firefighters, doctors, and nurses.",
          "Secondary: athletic trainers and other first responders.",
        ],
      },
      {
        heading: "Certification and duration",
        paragraphs: [
          "On successful completion, students receive a BLS for Healthcare Providers course completion certificate, valid for two years.",
          "The description states that the course duration is 2 days and the cost is $80. The course list shows 1 day.",
        ],
      },
    ],
    relatedServiceSlugs: ["emergency-response-training"],
    quizTitle: "Basic Life Support (BLS)",
    quizSeconds: 1500,
    sortOrder: 5,
  },
];

export function courseBySlug(slug: string) {
  return courses.find((course) => course.slug === slug);
}
