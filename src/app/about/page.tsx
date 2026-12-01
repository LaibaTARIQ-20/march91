import type { Metadata } from "next";
import { aboutContent } from "@/content/about";
import Container from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "About",
  description: aboutContent.description,
};

export default function AboutPage() {
  return (
    <Container className="py-16 desk:py-24">
      <div className="max-w-2xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-8 text-navy">
          About March &#8217;91
        </h1>

        <div className="article-text font-body text-base leading-relaxed mb-12 text-ink space-y-4">
          {aboutContent.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <section>
          <h2 className="font-display text-xl font-bold mb-4 text-navy">
            The Team
          </h2>
          <p className="font-body text-base leading-relaxed mb-6 pb-4 border-b border-line text-ink">
            {aboutContent.teamIntro}
          </p>
          <ul className="flex flex-col gap-5">
            {aboutContent.team.map((member) => (
              <li key={member.name} className="flex flex-col gap-0.5">
                <span className="font-display text-base font-bold text-navy">
                  {member.name}
                </span>
                <span className="font-heading text-xs tracking-[0.08em] uppercase text-muted">
                  {member.role}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Container>
  );
}
