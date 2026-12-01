import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Wrap from "@/components/ui/Wrap";
import ReadingProgress from "@/components/article/ReadingProgress";
import { reviews } from "@/content/reviews";

export function generateStaticParams() {
  return reviews.map((r) => ({ id: r.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const review = reviews.find((r) => r.id === id);
  if (!review) return {};

  return {
    title: `${review.title} — Movie Review`,
    description: review.text[0]?.slice(0, 160),
    openGraph: review.poster ? { images: [{ url: review.poster }] } : undefined,
  };
}

export default async function ReviewDetailPage({ params }: Props) {
  const { id } = await params;
  const review = reviews.find((r) => r.id === id);

  if (!review) {
    notFound();
  }

  return (
    <div className="py-16 desk:py-24">
      <ReadingProgress />

      <Wrap>
        <div className="mx-auto max-w-2xl">
          <Link
            href="/nust-boxd"
            className="mb-8 inline-block font-heading text-[11px] font-medium uppercase tracking-[0.16em] text-gold-text hover:text-navy transition-colors"
          >
            &larr; Back to NUST Box&#8217;d
          </Link>

          <span className="kicker mb-2 block">Movie Review</span>
          <h1 className="font-display text-4xl font-black leading-[1.08] tracking-[-0.02em] text-navy md:text-5xl">
            {review.title}
          </h1>
          <p className="byline mt-3 text-muted">By {review.writer}</p>

          <div className="relative my-8 aspect-2/3 max-w-md border border-line/60 bg-cream-dark">
            <Image
              src={review.poster}
              alt={`${review.title} poster`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 448px"
              className="object-cover"
            />
          </div>

          <div className="article-text space-y-5 font-body text-[1.0625rem] leading-[1.8] text-ink">
            {review.text.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Wrap>
    </div>
  );
}
