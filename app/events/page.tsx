import Link from "next/link";
import { PageIntro } from "@/components/ui";

export const metadata = {
  title: "Events",
  description: "Ask Life Plus for the next training date, or book a course at your workplace.",
};

export default function EventsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Events"
        title="Training dates"
        lede="Tell us the course and the dates that suit you. We confirm a place, or we bring the training to your site."
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="max-w-3xl space-y-4 text-lg leading-8">
          <p>
            Advanced Cardiac Life Support runs once every month and takes three full days. Ask us for
            the next date.
          </p>
          <p>
            Most courses can be held at your workplace. Send the dates and location through the
            registration or quotation form.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/training/advanced-cardiac-life-support-acls" className="btn btn-ghost">
            ACLS course
          </Link>
          <Link href="/register" className="btn btn-primary">
            Register for a course
          </Link>
          <Link href="/contact" className="btn btn-ink">
            Contact the office
          </Link>
        </div>
      </div>
    </>
  );
}
