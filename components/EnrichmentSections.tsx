import Reveal from "@/components/Reveal";
import { enrichmentSections } from "@/lib/enrichment-2026-12/sections";

/**
 * Renders the December 2026 enrichment sections for a route, using the same
 * section, heading and paragraph styling as the existing page body.
 * Renders nothing for routes without enrichment.
 */
export default function EnrichmentSections({ path }: { path: string }) {
  const sections = enrichmentSections[path];
  if (!sections || sections.length === 0) return null;
  return (
    <div data-enrichment="2026-12">
      {sections.map((section, idx) => (
        <section
          key={section.heading}
          className={`${idx % 2 === 0 ? "bg-brand-bg" : "bg-white"} py-16 lg:py-20`}
        >
          <div className="mx-auto max-w-4xl px-6">
            <Reveal>
              <h2 className="section-title text-2xl md:text-4xl text-brand-navyDark font-semibold leading-tight">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="mt-5 text-base md:text-lg text-brand-text leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>
        </section>
      ))}
    </div>
  );
}
