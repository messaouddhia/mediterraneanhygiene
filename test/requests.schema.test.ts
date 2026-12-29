import { describe, expect, it } from "vitest";

import { requestSchema } from "@/lib/requests.schema";

describe("property request rules", () => {
  it("accepts a name and a Tunisian phone number", () => {
    const r = requestSchema.safeParse({ name: "Salma", phone: "+216 26 607 037" });
    expect(r.success).toBe(true);
  });

  it("rejects a request without a name", () => {
    expect(requestSchema.safeParse({ name: " ", phone: "+216 26 607 037" }).success).toBe(false);
  });

  it("rejects a phone number that is not a number", () => {
    expect(requestSchema.safeParse({ name: "Salma", phone: "call me" }).success).toBe(false);
  });

  it("rejects an unknown request type", () => {
    expect(
      requestSchema.safeParse({ name: "Salma", phone: "26607037", requestType: "swap" }).success,
    ).toBe(false);
  });
});
