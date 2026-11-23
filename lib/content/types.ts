export type CourseSection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
};

export type CourseLevel = "beginner" | "intermediate" | "advance";

export type CourseCategory =
  | "Medical Programs"
  | "Health & Safety Programs"
  | "Rescue Services"
  | "General";
