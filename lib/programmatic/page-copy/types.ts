// Hand-written, page-specific body copy for existing programmatic URLs.
// Each entry replaces only the words on one page. Templates, layout,
// headings, internal links, titles, descriptions and canonicals are untouched.

export type Faq = { q: string; a: string };

/** Body copy for one service x city page rendered by app/(site)/[programmaticSlug]. */
export type ServicePageCopy = {
  kind: "service";
  intro: string;
  whatItIs: string;
  whyHere: string;
  howItWorks: string[];
  whoItsFor: string;
  helpsWith: string[];
  expect: string[];
  commute: string;
  lifestyle: string;
  directions: string;
  whenToSeek: string[];
  examStory: string;
  localSymptoms: string[];
  vsChain: string;
  searchIntent: string;
  about: string;
  landmarks: string[];
  faqs: Faq[];
  cta: string;
};

/** Body copy for one city page rendered by components/LocalSeoPage. */
export type CityHubCopy = {
  kind: "city";
  intro: string;
  whyChoose: string;
  focusPoints: string[];
  commute: string;
  lifestyle: string;
  directions: string;
  faqs: Faq[];
  conditionsLead: string;
  conditions: string[];
  conditionsClose: string;
  techniquesLead: string;
  techniques: { title: string; body: string }[];
  techniquesClose: string;
  visitLead: string;
  visitSteps: string[];
  visitClose: string;
  benefitsLead: string;
  benefits: string[];
  benefitsClose: string;
  cta: string;
};

export type PageCopy = ServicePageCopy | CityHubCopy;
