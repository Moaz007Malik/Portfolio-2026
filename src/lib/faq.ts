export type FaqItem = {
  question: string;
  answer: string;
};

/** Pull Q&A pairs from a `## Frequently asked questions` markdown block. */
export function extractFaqsFromMarkdown(markdown: string): FaqItem[] {
  const heading = /^##\s+Frequently asked questions\s*$/im.exec(markdown);
  if (!heading || heading.index === undefined) return [];

  const after = markdown.slice(heading.index + heading[0].length);
  const nextH2 = after.search(/^##\s+/m);
  const section = (nextH2 === -1 ? after : after.slice(0, nextH2)).trim();
  if (!section) return [];

  const chunks = section.split(/^###\s+/m).map((chunk) => chunk.trim()).filter(Boolean);
  const faqs: FaqItem[] = [];

  for (const chunk of chunks) {
    const newline = chunk.indexOf("\n");
    const question = (newline === -1 ? chunk : chunk.slice(0, newline)).trim();
    const answer = (newline === -1 ? "" : chunk.slice(newline + 1))
      .trim()
      .replace(/\n+/g, " ")
      .replace(/\s+/g, " ");
    if (question && answer) {
      faqs.push({ question, answer });
    }
  }

  return faqs;
}

export function faqPageJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
