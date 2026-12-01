import Image from "next/image";
import Link from "next/link";
import ImageFrame from "@/components/ui/ImageFrame";
import { reviews } from "@/content/reviews";

/** First paragraph long enough to work as a teaser ("Inspiring." alone would not). */
function pickPreview(text: string[]): string {
  return text.find((paragraph) => paragraph.length > 120) ?? text[0] ?? "";
}

export default function ReviewList() {
  return (
    <div className="border-t border-line py-12">
      {/* Group heading */}
      <div className="mb-10">
        <span className="kicker block">NUST Box&#8217;d</span>
        <h2 className="h2 mt-2 font-display font-black text-navy">
          Movie <em className="font-medium italic">Reviews</em>
        </h2>
      </div>

      {/* 2 columns from desk, 1 on mobile */}
      <div className="grid grid-cols-1 items-start gap-8 desk:grid-cols-2">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="group/review border border-line/60 bg-cream p-6"
          >
            <Link
              href={`/nust-boxd/reviews/${review.id}`}
              className="group/summary block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <ImageFrame
                showChip={false}
                className="mb-5 aspect-2/3 border border-line/40 bg-cream-dark"
              >
                <Image
                  src={review.poster}
                  alt={`${review.title} poster`}
                  fill
                  sizes="(max-width: 820px) 100vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover/summary:scale-[1.02]"
                />
              </ImageFrame>

              <span className="kicker mb-1 block">Movie Review</span>
              <h3 className="mb-1 font-display text-2xl font-bold text-navy group-hover/summary:text-gold-text transition-colors">
                {review.title}
              </h3>
              <span className="byline mb-3 block text-muted">
                By {review.writer}
              </span>

              <span className="mb-4 line-clamp-3 block font-body text-sm leading-relaxed text-ink">
                {pickPreview(review.text)}
              </span>

              <span className="inline-flex w-fit items-center border border-navy px-6.5 py-3.5 font-body text-[11px] font-medium uppercase leading-none tracking-[0.16em] text-navy transition-colors duration-200 group-hover/summary:bg-navy group-hover/summary:text-cream">
                Read review &rarr;
              </span>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
