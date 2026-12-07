import type { CityCopy } from "../cities";
import type { ServiceCopy } from "../services";
import type { buildEnrichedCopy } from "../enrich";
import type { CityHubCopy, PageCopy, ServicePageCopy } from "./types";
import { PAGES } from "./pages";

export type { CityHubCopy, PageCopy, ServicePageCopy } from "./types";

type Enriched = ReturnType<typeof buildEnrichedCopy>;

const BY_SLUG: Record<string, PageCopy> = PAGES;

export function getServicePageCopy(slug: string): ServicePageCopy | null {
  const c = BY_SLUG[slug];
  return c && c.kind === "service" ? c : null;
}

export function getCityHubCopy(slug: string): CityHubCopy | null {
  const c = BY_SLUG[slug];
  return c && c.kind === "city" ? c : null;
}

/** Swap the shared service text for the page's own text. Names, slugs and templates stay. */
export function withServiceCopy(service: ServiceCopy, copy: ServicePageCopy | null): ServiceCopy {
  if (!copy) return service;
  return {
    ...service,
    whatItIs: copy.whatItIs,
    howItWorks: copy.howItWorks,
    whoItsFor: copy.whoItsFor,
    helpsWith: copy.helpsWith,
    expect: copy.expect,
    // The page's full FAQ list is carried on the enriched copy below.
    faqs: [],
  };
}

export function withCityCopy(city: CityCopy, copy: ServicePageCopy | null): CityCopy {
  if (!copy) return city;
  return { ...city, landmarks: copy.landmarks };
}

export function withEnrichedCopy(enriched: Enriched, copy: ServicePageCopy | null): Enriched {
  if (!copy) return enriched;
  return {
    ...enriched,
    intro: copy.intro,
    commute: copy.commute,
    lifestyle: copy.lifestyle,
    whyHere: copy.whyHere,
    directions: copy.directions,
    whenToSeek: copy.whenToSeek,
    examStory: copy.examStory,
    vsChain: copy.vsChain,
    searchIntent: copy.searchIntent,
    localSymptoms: copy.localSymptoms,
    extraFaqs: copy.faqs,
  };
}

export function withHubStory(enriched: Enriched | null, copy: CityHubCopy | null): Enriched | null {
  if (!enriched || !copy) return enriched;
  return {
    ...enriched,
    commute: copy.commute,
    lifestyle: copy.lifestyle,
    directions: copy.directions,
    extraFaqs: copy.faqs,
  };
}
