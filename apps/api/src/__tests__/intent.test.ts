import { describe, expect, it } from "vitest";
import { normalizeMessage, resolveIntent } from "../intent.js";

describe("intent resolution", () => {
  it("normalizes punctuation and casing", () => {
    expect(normalizeMessage("  Online Check-In?! ")).toBe("online check in");
  });

  it("resolves exact aliases", () => {
    expect(resolveIntent("baggage")).toBe("baggage");
    expect(resolveIntent("Travel ID")).toBe("travel_id");
  });

  it("resolves fuzzy user questions", () => {
    expect(resolveIntent("Can I change my flight?")).toBe("rebooking");
    expect(resolveIntent("Is my flight delayed?")).toBe("delays");
    expect(resolveIntent("Tell me about Redis")).toBe("redis_partnership");
  });

  it("falls back for unknown messages", () => {
    expect(resolveIntent("What is the best sandwich near gate A?")).toBe("fallback");
  });
});
