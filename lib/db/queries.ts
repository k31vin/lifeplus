import { io } from "next/cache";
import { and, asc, eq, gte, ilike, or, type SQL } from "drizzle-orm";
import { getDb } from "./index";
import { courses, enquiries, events, reviews, services, type EnquiryInsert } from "./schema";

export type CourseFilters = {
  q?: string;
  level?: string;
  category?: string;
};

function likePattern(q: string) {
  const cleaned = q.replace(/[%_]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
  if (cleaned.length < 2) return null;
  return `%${cleaned}%`;
}

export async function listServices() {
  await io();
  return getDb().select().from(services).orderBy(asc(services.sortOrder));
}

export async function getService(slug: string) {
  await io();
  const [service] = await getDb()
    .select()
    .from(services)
    .where(eq(services.slug, slug))
    .limit(1);
  return service ?? null;
}

export async function listCourses(filters: CourseFilters = {}) {
  await io();
  const conditions: SQL[] = [];
  const level = filters.level?.trim();
  const category = filters.category?.trim();
  const pattern = filters.q ? likePattern(filters.q) : null;

  if (level === "beginner" || level === "intermediate" || level === "advance") {
    conditions.push(eq(courses.level, level));
  }
  if (
    category === "Medical Programs" ||
    category === "Health & Safety Programs" ||
    category === "Rescue Services" ||
    category === "General"
  ) {
    conditions.push(eq(courses.category, category));
  }
  if (pattern) {
    const search = or(
      ilike(courses.title, pattern),
      ilike(courses.shortDescription, pattern),
    );
    if (search) conditions.push(search);
  }

  return getDb()
    .select()
    .from(courses)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(asc(courses.sortOrder));
}

export async function getCourse(slug: string) {
  await io();
  const db = getDb();
  const [course] = await db.select().from(courses).where(eq(courses.slug, slug)).limit(1);
  if (!course) return null;
  const courseReviews = await db
    .select()
    .from(reviews)
    .where(and(eq(reviews.courseSlug, slug), gte(reviews.rating, 4)));
  return { course, reviews: courseReviews };
}

export async function listReviews() {
  await io();
  return getDb()
    .select({
      id: reviews.id,
      authorName: reviews.authorName,
      rating: reviews.rating,
      body: reviews.body,
      publishedLabel: reviews.publishedLabel,
      courseSlug: reviews.courseSlug,
      courseTitle: courses.title,
    })
    .from(reviews)
    .innerJoin(courses, eq(courses.slug, reviews.courseSlug))
    .where(gte(reviews.rating, 4))
    .orderBy(asc(courses.sortOrder));
}

export async function listEvents() {
  await io();
  return getDb().select().from(events).orderBy(asc(events.eventDate));
}

export async function createEvent(values: {
  title: string;
  eventDate: string;
  location: string | null;
  details: string | null;
}) {
  const [row] = await getDb().insert(events).values(values).returning({ id: events.id });
  return row?.id;
}

export async function updateEvent(
  id: string,
  values: {
    title: string;
    eventDate: string;
    location: string | null;
    details: string | null;
  },
) {
  await getDb().update(events).set(values).where(eq(events.id, id));
}

export async function deleteEvent(id: string) {
  await getDb().delete(events).where(eq(events.id, id));
}

export async function createEnquiry(values: EnquiryInsert) {
  const [row] = await getDb()
    .insert(enquiries)
    .values(values)
    .returning({ id: enquiries.id });
  if (!row) {
    throw new Error("Enquiry insert did not return an id");
  }
  return row.id;
}
