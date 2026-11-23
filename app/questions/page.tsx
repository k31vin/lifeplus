import Link from "next/link";
import { PageIntro } from "@/components/ui";
import { faqs, quizzes } from "@/lib/content/quizzes";

export const metadata = {
  title: "Questions",
  description:
    "Practice quizzes listed by Life Plus, and answers drawn from the public site and company profile.",
};

export default function QuestionsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Questions"
        title="Quizzes and practical answers"
        lede="The current site’s Questions section is a set of timed quizzes. Opening one asks you to log in, and the questions are not published, so they are listed here and not reproduced."
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="font-serif text-3xl">Listed quizzes</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {quizzes.map((quiz) => (
            <li key={quiz.slug} className="border border-line bg-white p-5">
              <h3 className="font-serif text-2xl">{quiz.title}</h3>
              <p className="mt-2 text-sm text-muted">{quiz.summary}</p>
              <p className="mt-3 text-sm">Duration: {quiz.durationSeconds.toLocaleString("en-KE")} seconds</p>
              <Link href={`/training/${quiz.courseSlug}`} className="mt-3 inline-block font-semibold text-red">
                {quiz.courseTitle}
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 font-serif text-3xl">Answers from published facts</h2>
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
