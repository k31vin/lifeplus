import { PageIntro } from "@/components/ui";

export const metadata = {
  title: "Testimonials",
  description: "A look at Life Plus training, from learners and sessions.",
};

const channelUploads = "UUFiUtNZ4Hj6ldmjve5nLSkQ";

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
            src={`https://www.youtube-nocookie.com/embed/videoseries?list=${channelUploads}`}
            title="Life Plus training"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <p className="mt-3 text-sm text-muted">
          When a film ends, the next one from the Life Plus channel starts. Use the player’s previous and next buttons to move between them.
        </p>
      </div>
    </>
  );
}
