import { config } from "dotenv";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { courses as courseContent } from "../lib/content/courses";
import { reviews as reviewContent } from "../lib/content/reviews";
import { services as serviceContent } from "../lib/content/services";
import { courses, reviews, services } from "../lib/db/schema";
import { postgresSsl } from "../lib/db/ssl";

config({ path: ".env" });

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set");
  }

  const sql = postgres(url, { max: 1, ssl: postgresSsl(url) });
  const db = drizzle(sql);

  await db.delete(reviews);
  await db.delete(courses);
  await db.delete(services);

  await db.insert(services).values(
    serviceContent.map((service) => ({
      slug: service.slug,
      title: service.title,
      summary: service.summary,
      paragraphs: service.paragraphs,
      includes: service.includes,
      relatedCourseSlugs: service.relatedCourseSlugs,
      sortOrder: service.sortOrder,
    })),
  );

  await db.insert(courses).values(
    courseContent.map((course) => ({
      slug: course.slug,
      title: course.title,
      shortDescription: course.shortDescription,
      category: course.category,
      level: course.level,
      durationLabel: course.durationLabel,
      priceLabel: course.priceLabel,
      notes: course.notes,
      sections: course.sections,
      relatedServiceSlugs: course.relatedServiceSlugs,
      quizTitle: course.quizTitle,
      quizSeconds: course.quizSeconds,
      sortOrder: course.sortOrder,
    })),
  );

  await db.insert(reviews).values(
    reviewContent.map((review) => ({
      courseSlug: review.courseSlug,
      authorName: review.authorName,
      rating: review.rating,
      body: review.body,
      publishedLabel: review.publishedLabel,
    })),
  );

  const courseRows = await db.select({ slug: courses.slug }).from(courses);
  const serviceRows = await db.select({ slug: services.slug }).from(services);
  const reviewRows = await db.select({ id: reviews.id }).from(reviews);
  const bls = await db
    .select({ title: courses.title })
    .from(courses)
    .where(eq(courses.slug, "basic-life-support"));

  console.log(
    `Seeded ${serviceRows.length} services, ${courseRows.length} courses, ${reviewRows.length} reviews.`,
  );
  console.log(`BLS check: ${bls[0]?.title ?? "missing"}`);

  await sql.end();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
