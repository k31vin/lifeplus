import { PageIntro } from "@/components/ui";

export const metadata = {
  title: "Testimonials",
  description: "A look at Life Plus training, from learners and sessions.",
};

const videoId = "RiiN8R1O0R8";

export default function TestimonialsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Testimonials"
        title="From our training sessions"
        lede="Hear how a Life Plus course runs, and what learners take back to work."
      />
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="aspect-video w-full bg-ink">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
            title="Life Plus training"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </>
  );
}
