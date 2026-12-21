import Link from "next/link";
import { PageIntro } from "@/components/ui";
import { faqs, quizDurationLabel, quizzes } from "@/lib/content/quizzes";

const assessmentLogin = "https://lms.lifeplus.co.ke/";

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
        lede="Open the course, enter your details, and attend the training. Then log in and sit the assessment. The Life Plus team marks the score and sends you a report."
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="font-serif text-3xl">Assessments after training</h2>
        <p className="mt-3 max-w-3xl leading-7">
          Learners who have finished the training can log in and sit the assessment on the Life Plus learning site.
        </p>
        <a href={assessmentLogin} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5">
          Log in to the LMS
        </a>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {quizzes.map((quiz) => (
            <li key={quiz.slug} className="border border-line bg-white p-5">
              <h3 className="font-serif text-2xl">
                <Link href={`/training/${quiz.courseSlug}`} className="hover:text-red">
                  {quiz.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm text-muted">{quiz.summary}</p>
              <p className="mt-3 text-sm">Duration: {quizDurationLabel(quiz.durationSeconds)}</p>
              <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
                <Link href={`/training/${quiz.courseSlug}`} className="text-red">
                  See {quiz.courseTitle}
                </Link>
                <a href={assessmentLogin} target="_blank" rel="noopener noreferrer">
                  Log in and do this assessment
                </a>
              </p>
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
