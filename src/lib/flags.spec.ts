import { existsSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { flagUrl } from "./flags";

describe("flagUrl", () => {
  it("finds the flag of a country and of the nations of the UK", () => {
    expect(flagUrl("Brazil")).toBe("/flags/br.svg");
    expect(flagUrl("England")).toBe("/flags/gb-eng.svg");
    expect(existsSync("public/flags/gb-eng.svg")).toBe(true);
    expect(readdirSync("public/flags").length).toBeGreaterThan(100);
  });

  it("shows nothing when the country is missing, unknown or two at once", () => {
    expect(flagUrl(null)).toBeNull();
    expect(flagUrl("Atlantis")).toBeNull();
    expect(flagUrl("Japan / South Korea")).toBeNull();
  });
});
