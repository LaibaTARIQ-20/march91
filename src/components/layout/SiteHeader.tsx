import Link from "next/link";
import Image from "next/image";
import CategoryNav from "@/components/layout/CategoryNav";
import MobileMenu from "@/components/layout/MobileMenu";

/**
 * Site header — matches docs/reference/homepage-mockup.html.
 * Masthead: centred "March '91" (curly apostrophe), Playfair 900,
 * clamp(48px,7vw,104px), tracking -0.03em, navy.
 * Padding 34px top, 22px bottom. No top bar.
 * Sticky CategoryNav below. Hamburger shown below desk breakpoint (821px).
 */
export default function SiteHeader() {
  return (
    <header className="bg-cream">
      {/* ── Centred Masthead ── */}
      <div
        id="site-masthead"
        className="relative text-center pt-8.5 pb-5.5 px-5"
      >
        <p
          className="font-display font-black text-[clamp(48px,7vw,104px)] tracking-[-0.03em] leading-none text-navy m-0"
        >
          <Link href="/" className="hover:opacity-95 transition-opacity inline-block">
            March &#8217;91
          </Link>
        </p>

        {/* NUST logo — top-left corner */}
        <div className="absolute top-3 left-3 md:top-5 md:left-6 z-10">
          <a
            href="https://nust.edu.pk/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="NUST official website"
            className="inline-block hover:opacity-85 transition-opacity focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
          >
            <Image
              src="/images/logos/NUST-emblem.png"
              alt="National University of Sciences & Technology (NUST) emblem"
              width={961}
              height={947}
              className="w-[44px] md:w-[80px] h-auto"
            />
          </a>
        </div>

        {/* Hamburger — visible only below desk (821px) */}
        <div className="desk:hidden absolute right-5 top-1/2 -translate-y-1/2">
          <MobileMenu />
        </div>
      </div>

      {/* ── Sticky Category Navigation (hidden below desk) ── */}
      <CategoryNav />
    </header>
  );
}
