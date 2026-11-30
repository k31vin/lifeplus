import Link from "next/link";
import { PageIntro } from "@/components/ui";
import { faqs, quizDurationLabel, quizzes } from "@/lib/content/quizzes";

export const metadata = {
  title: "Questions",
  description: "Course assessments at Life Plus, and answers about training, services, and the office.",
};

export default function QuestionsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Questions"
        title="Assessments and answers"
        lede="Register for a course, attend the training, then sit the assessment. The Life Plus team marks the score and sends you a report."
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="font-serif text-3xl">Assessments after training</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {quizzes.map((quiz) => (
            <li key={quiz.slug} className="border border-line bg-white p-5">
              <h3 className="font-serif text-2xl">{quiz.title}</h3>
              <p className="mt-2 text-sm text-muted">{quiz.summary}</p>
              <p className="mt-3 text-sm">Duration: {quizDurationLabel(quiz.durationSeconds)}</p>
              <Link href={`/register?course=${quiz.courseSlug}`} className="mt-3 inline-block font-semibold text-red">
                Register for {quiz.courseTitle}
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 font-serif text-3xl">Common questions</h2>
        <div className="mt-6 divide-y divide-line border border-line bg-white">
          {faqs.map((faq) => (
            <details key={faq.question} className="group p-5">
              <summary className="cursor-pointer font-semibold marker:text-red">{faq.question}</summary>
              <p className="mt-3 max-w-3xl leading-7 text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </>
  );
}
