import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync("src/pages/PlumbingPage.tsx", "utf8");

describe("plumbing pricing guidance", () => {
  it("labels the figures as typical 2026 Orlando market ranges, not guaranteed FiveServ prices", () => {
    expect(source).toContain("typical Orlando market ranges in 2026, not guaranteed FiveServ prices");
  });

  it.each([
    ["service call or minor repair", "~$150–$400"],
    ["drain cleaning", "~$150–$350"],
    ["water heater repair", "~$150–$600"],
    ["tank water heater replacement", "~$1,500–$3,500"],
    ["tankless water heater work", "~$2,500–$5,500"],
    ["slab leak spot repair", "~$800–$4,000"],
  ])("keeps the requested %s market range", (_label, range) => {
    expect(source).toContain(`range: "${range}"`);
  });
});
