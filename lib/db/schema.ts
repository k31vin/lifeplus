import { sql } from "drizzle-orm";
import {
  check,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import type { CourseSection } from "../content/types";

export const services = pgTable("services", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  paragraphs: jsonb("paragraphs").$type<string[]>().notNull(),
  includes: jsonb("includes").$type<string[]>().notNull(),
  relatedCourseSlugs: jsonb("related_course_slugs").$type<string[]>().notNull(),
  sortOrder: integer("sort_order").notNull(),
});

export const courses = pgTable("courses", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  shortDescription: text("short_description").notNull(),
  category: text("category").notNull(),
  level: text("level").notNull(),
  durationLabel: text("duration_label").notNull(),
  priceLabel: text("price_label").notNull(),
  notes: jsonb("notes").$type<string[]>().notNull(),
  sections: jsonb("sections").$type<CourseSection[]>().notNull(),
  relatedServiceSlugs: jsonb("related_service_slugs").$type<string[]>().notNull(),
  quizTitle: text("quiz_title"),
  quizSeconds: integer("quiz_seconds"),
  sortOrder: integer("sort_order").notNull(),
});

export const events = pgTable("events", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  eventDate: text("event_date").notNull(),
  location: text("location"),
  details: text("details"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const reviews = pgTable("reviews", {
  id: uuid("id").primaryKey().defaultRandom(),
  courseSlug: text("course_slug")
    .notNull()
    .references(() => courses.slug, { onDelete: "cascade" }),
  authorName: text("author_name").notNull(),
  rating: integer("rating").notNull(),
  body: text("body"),
  publishedLabel: text("published_label").notNull(),
});

/**
 * Contact, quotation, and registration requests.
 * `source`, `status`, and `created_at` are the fields a later CRM sync can rely on.
 * This application does not call a CRM. Inserts use source "website" and status "new".
 * Status may later be in_review or closed. No status workflow is implemented here.
 */
export const enquiries = pgTable(
  "enquiries",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    type: text("type").notNull(),
    source: text("source").notNull().default("website"),
    status: text("status").notNull().default("new"),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone").notNull(),
    organisation: text("organisation"),
    subject: text("subject"),
    message: text("message"),
    serviceSlug: text("service_slug"),
    courseSlug: text("course_slug"),
    courseTitle: text("course_title"),
    participantCount: integer("participant_count"),
    preferredDates: text("preferred_dates"),
    preferredLocation: text("preferred_location"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("enquiries_type_created_at_idx").on(table.type, table.createdAt),
    index("enquiries_status_idx").on(table.status),
    index("enquiries_source_idx").on(table.source),
    check(
      "enquiries_type_check",
      sql`${table.type} in ('contact', 'quotation', 'registration')`,
    ),
    check(
      "enquiries_status_check",
      sql`${table.status} in ('new', 'in_review', 'closed')`,
    ),
  ],
);

export type ServiceRow = typeof services.$inferSelect;
export type CourseRow = typeof courses.$inferSelect;
export type ReviewRow = typeof reviews.$inferSelect;
export type EventRow = typeof events.$inferSelect;
export type EnquiryInsert = typeof enquiries.$inferInsert;
