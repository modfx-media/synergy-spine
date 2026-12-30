import { describe, it, mock, beforeEach } from "node:test";
import assert from "node:assert/strict";

// ---------------------------------------------------------------------------
// In-memory Blob store
// ---------------------------------------------------------------------------

const blobStore = new Map<string, string>();
let putCalls: Array<{ pathname: string; body: string; options: Record<string, unknown> }> = [];
let putShouldThrow = false;

// ---------------------------------------------------------------------------
// Mock "@vercel/blob"
// ---------------------------------------------------------------------------

mock.module("@vercel/blob", {
  namedExports: {
    put: async (pathname: string, body: string | ReadableStream, options?: Record<string, unknown>) => {
      if (putShouldThrow) throw new Error("Blob put failed");
      const str = typeof body === "string" ? body : await new Response(body).text();
      blobStore.set(pathname, str);
      putCalls.push({ pathname, body: str, options: options ?? {} });
      return { url: `https://blob.example/${pathname}`, pathname };
    },
    get: async (pathname: string) => {
      const stored = blobStore.get(pathname);
      if (stored === undefined) return null;
      return {
        statusCode: 200,
        stream: new Response(stored).body,
      };
    },
  },
});

// ---------------------------------------------------------------------------
// Mock "next/cache" – unstable_cache just calls through (no caching layer)
// ---------------------------------------------------------------------------

mock.module("next/cache", {
  namedExports: {
    unstable_cache: (fn: (...args: unknown[]) => unknown) => {
      return (...args: unknown[]) => fn(...args);
    },
  },
});

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const SUCCESS_RESPONSE = {
  rating: 4.8,
  userRatingCount: 123,
  googleMapsUri: "https://maps.example",
  reviews: [
    {
      rating: 5,
      text: { text: "Great care" },
      authorAttribution: { displayName: "Ann" },
    },
  ],
};

const FAILURE_RESPONSE = {
  status: 429,
  ok: false,
  statusText: "Too Many Requests",
  json: async () => ({ error: { message: "RESOURCE_EXHAUSTED" } }),
};

function mockFetchSuccess() {
  globalThis.fetch = mock.fn(async () => ({
    ok: true,
    status: 200,
    statusText: "OK",
    json: async () => SUCCESS_RESPONSE,
  })) as unknown as typeof globalThis.fetch;
}

function mockFetchFailure() {
  globalThis.fetch = mock.fn(async () => FAILURE_RESPONSE) as unknown as typeof globalThis.fetch;
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("google-reviews-snapshot", () => {
  beforeEach(() => {
    blobStore.clear();
    putCalls = [];
    putShouldThrow = false;
    process.env.GOOGLE_PLACES_API_KEY = "test-api-key";
    process.env.BLOB_READ_WRITE_TOKEN = "test-blob-token";
  });

  it("1. successful read returns reviewCount 123 and writes snapshot to Blob", async () => {
    mockFetchSuccess();

    const { getDisplayedGoogleReviews } = await import("./google-reviews");
    const result = await getDisplayedGoogleReviews();

    assert.equal(result.meta.reviewCount, 123);

    // Verify put was called with correct path and options
    assert.equal(putCalls.length, 1);
    assert.equal(putCalls[0].pathname, "cache/google-reviews-last-good.json");
    assert.equal(putCalls[0].options.addRandomSuffix, false);
    assert.equal(putCalls[0].options.allowOverwrite, true);
    assert.equal(putCalls[0].options.access, "public");

    // Verify stored JSON shape
    const stored = blobStore.get("cache/google-reviews-last-good.json");
    assert.ok(stored, "Snapshot should be stored in blob");
    const parsed = JSON.parse(stored!);
    assert.equal(parsed.reviewCount, 123);
    assert.equal(typeof parsed.fetchedAt, "string");
    assert.ok(parsed.fetchedAt.length > 0);
  });

  it("2. failed read returns snapshot numbers (reviewCount 123, review named Ann)", async () => {
    // Seed the blob store with a valid snapshot (simulating test 1 having run)
    const snapshot = {
      rating: 4.8,
      reviewCount: 123,
      reviews: [
        {
          quote: "Great care",
          name: "Ann",
          rating: 5,
        },
      ],
      meta: {
        rating: 4.8,
        reviewCount: 123,
        fiveStarCount: 1,
        placeId: process.env.GOOGLE_PLACE_ID?.trim() || "",
        reviewsUrl: "https://maps.example",
      },
      fetchedAt: new Date().toISOString(),
    };
    blobStore.set("cache/google-reviews-last-good.json", JSON.stringify(snapshot));

    mockFetchFailure();

    const { getDisplayedGoogleReviews } = await import("./google-reviews");
    const result = await getDisplayedGoogleReviews();

    assert.equal(result.meta.reviewCount, 123);
    assert.equal(result.reviews[0].name, "Ann");
  });

  it("3. no snapshot stored and Blob get returns null → designed fallback", async () => {
    // Ensure blob store is empty (no snapshot)
    blobStore.clear();

    mockFetchFailure();

    const { getDisplayedGoogleReviews } = await import("./google-reviews");
    const result = await getDisplayedGoogleReviews();

    // Should not throw and should return the designed fallback
    assert.ok(result.meta.reviewCount > 0, "Should have a reviewCount from fallback");
    assert.ok(Array.isArray(result.reviews));
    assert.ok(result.reviews.length > 0);
  });

  it("4. no BLOB_READ_WRITE_TOKEN → failed read returns fallback; success does not call put", async () => {
    // Remove blob token
    delete process.env.BLOB_READ_WRITE_TOKEN;
    blobStore.clear();

    // First: failed read should return designed fallback without throwing
    mockFetchFailure();

    const mod = await import("./google-reviews");
    const resultFail = await mod.getDisplayedGoogleReviews();

    assert.ok(resultFail.meta.reviewCount > 0, "Should have a reviewCount from fallback");
    assert.ok(Array.isArray(resultFail.reviews));
    assert.ok(resultFail.reviews.length > 0);

    // Reset put tracking
    putCalls = [];

    // Second: successful read should NOT call put (no token)
    mockFetchSuccess();

    const mod2 = await import("./google-reviews");
    const resultSuccess = await mod2.getDisplayedGoogleReviews();

    assert.equal(resultSuccess.meta.reviewCount, 123);
    assert.equal(putCalls.length, 0, "put should not be called without BLOB_READ_WRITE_TOKEN");
  });

  it("5. Blob put that throws does not break a successful read (still returns 123)", async () => {
    process.env.BLOB_READ_WRITE_TOKEN = "test-blob-token";
    blobStore.clear();
    putCalls = [];
    putShouldThrow = true;

    mockFetchSuccess();

    const { getDisplayedGoogleReviews } = await import("./google-reviews");
    const result = await getDisplayedGoogleReviews();

    assert.equal(result.meta.reviewCount, 123);
    assert.ok(Array.isArray(result.reviews));
    assert.ok(result.reviews.length > 0);
  });
});
