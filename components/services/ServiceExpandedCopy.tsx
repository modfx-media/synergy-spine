import Link from "next/link";
import type { ExpandedCopy } from "@/lib/services-expanded-copy";

function renderInline(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (match) {
      return (
        <Link key={i} href={match[2]} className="text-brand-blue underline underline-offset-2">
          {match[1]}
        </Link>
      );
    }
    return part;
  });
}

export default function ServiceExpandedCopy({ copy }: { copy: ExpandedCopy }) {
  const faqs = copy.faqs;

  return (
    <>
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-6">
          {copy.blocks.map((block, i) => {
            if (block.type === "h2") {
              return (
                <h2 key={i} className="section-title mt-10 text-2xl md:text-3xl text-brand-navyDark font-semibold leading-tight">
                  {block.text}
                </h2>
              );
            } else if (block.type === "p") {
              return (
                <p key={i} className="mt-5 text-brand-text leading-relaxed text-base md:text-lg">
                  {renderInline(block.text)}
                </p>
              );
            } else if (block.type === "ul") {
              return (
                <ul key={i} className="mt-5 space-y-3 list-disc pl-6 text-brand-text leading-relaxed">
                  {block.items.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              );
            } else if (block.type === "table") {
              return (
                <div key={i} className="mt-6 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-brand-text">
                    <thead>
                      <tr>
                        {block.head.map((h, j) => (
                          <th key={j} className="border-b border-black/10 py-3 pr-4 font-semibold text-brand-navyDark">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row, j) => (
                        <tr key={j}>
                          {row.map((cell, k) => (
                            <td key={k} className="border-b border-black/5 py-3 pr-4 align-top">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }
            return null;
          })}

          {faqs.length > 0 && (
            <>
              <h2 className="section-title mt-10 text-2xl md:text-3xl text-brand-navyDark font-semibold leading-tight">
                Frequently asked questions
              </h2>
              {faqs.map((faq, i) => (
                <div key={i}>
                  <h3 className="mt-6 text-lg md:text-xl font-semibold text-brand-navyDark">
                    {faq.q}
                  </h3>
                  <p className="mt-2 text-brand-text leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </>
          )}

          {faqs.length > 0 && (
            <script type="application/ld+json">
              {JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": faqs.map((faq) => ({
                  "@type": "Question",
                  "name": faq.q,
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": faq.a,
                  },
                })),
              })}
            </script>
          )}
        </div>
      </section>
    </>
  );
}
