import Link from "next/link";
import { PageIntro } from "@/components/ui";
import { faqs, quizDurationLabel, quizzes } from "@/lib/content/quizzes";

export const metadata = {
  title: "Questions",
  description: "Practice quizzes and answers about Life Plus training, services, and how to reach the office.",
};

export default function QuestionsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Questions"
        title="Quizzes and answers"
        lede="Practice quizzes cover basic life support, first aid, fire safety, and occupational health and safety. They are for learners on those courses. Call the office if you want to sit one."
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="font-serif text-3xl">Practice quizzes</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {quizzes.map((quiz) => (
            <li key={quiz.slug} className="border border-line bg-white p-5">
              <h3 className="font-serif text-2xl">{quiz.title}</h3>
              <p className="mt-2 text-sm text-muted">{quiz.summary}</p>
              <p className="mt-3 text-sm">Duration: {quizDurationLabel(quiz.durationSeconds)}</p>
              <Link href={`/training/${quiz.courseSlug}`} className="mt-3 inline-block font-semibold text-red">
                {quiz.courseTitle}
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
