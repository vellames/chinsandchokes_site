import { describe, expect, it } from "vitest";
import { aRanked } from "../testing/in-memory-fight-repository";
import { difference, divisionSlug, isChampion, officialFact, officialLine, signed, toRankings, winChance } from "./rating";

describe("toRankings", () => {
  const heavy = aRanked("Hugo Heavy", { division: "Heavyweight", divisionRank: 1, poundForPoundRank: 2 });
  const fly = aRanked("Fred Fly", { division: "Flyweight", divisionRank: 1, poundForPoundRank: 1 });
  const second = aRanked("Sam Second", { division: "Flyweight", divisionRank: 2, poundForPoundRank: 3 });
  const woman = aRanked("Wanda Win", { division: "Women's Flyweight", divisionRank: 1, poundForPoundRank: 1 });
  const rankings = toRankings([heavy, second, woman, fly], "2026-12-12");
  const names = (tables: typeof rankings.divisions) => tables.map((t) => [t.slug, t.fighters.map((f) => f.fighter.name)]);

  it("orders the divisions by weight, men first, and each list by rank", () => {
    expect(names(rankings.divisions)).toEqual([
      ["flyweight", ["Fred Fly", "Sam Second"]],
      ["heavyweight", ["Hugo Heavy"]],
      ["womens-flyweight", ["Wanda Win"]],
    ]);
  });

  it("keeps men and women in separate pound for pound lists, and leaves empty ones out", () => {
    expect(names(rankings.poundForPound)).toEqual([
      ["pound-for-pound", ["Fred Fly", "Hugo Heavy", "Sam Second"]],
      ["womens-pound-for-pound", ["Wanda Win"]],
    ]);
    expect(toRankings([fly], "2026-12-12").poundForPound).toHaveLength(1);
  });
});

describe("the UFC's own ranking", () => {
  const at = (division: string, rank: number) => ({ division, rank, asOf: "2026-12-12" });

  it("reads the place in our division first, then the best one elsewhere", () => {
    expect(officialLine([at("Lightweight", 0)], "Lightweight")).toBe("UFC champion");
    expect(officialLine([at("Featherweight", 2), at("Lightweight", 4)], "Lightweight")).toBe("UFC No. 4");
    expect(officialLine([at("Heavyweight", 2), at("Light Heavyweight", 1)], "Middleweight")).toBe("UFC No. 1 at Light Heavyweight");
    expect(officialLine([], "Lightweight")).toBeNull();
    expect([isChampion([at("Lightweight", 1)]), isChampion([at("Lightweight", 1), at("Welterweight", 0)])]).toEqual([false, true]);
  });

  it("tells the place, and every other division the UFC ranks the fighter in", () => {
    expect(officialFact([at("Lightweight", 0)], "Lightweight")).toEqual({ value: "Champion", label: "in the UFC's own ranking" });
    expect(officialFact([at("Featherweight", 2), at("Lightweight", 4)], "Lightweight")).toEqual({ value: "No. 4", label: "in the UFC's own ranking, No. 2 at Featherweight" });
    expect(officialFact([at("Lightweight", 3)], "Featherweight")).toEqual({ value: "No. 3", label: "at Lightweight, in the UFC's own ranking" });
    expect(officialFact([], "Lightweight").value).toBe("Not ranked");
  });

  it("dates the lists", () => {
    expect(toRankings([aRanked("Ana Alves"), aRanked("Bia Braga", { official: [at("Lightweight", 3)] })], "2026-12-15").officialAsOf).toBe("2026-12-12");
  });
});

describe("text", () => {
  it("signs a change and makes addresses", () => {
    expect([12, -7, 0].map(signed)).toEqual(["+12", "−7", "0"]);
    expect(difference({ before: 1500, after: 1651 })).toBe(151);
    expect(divisionSlug("Women's Light Heavyweight")).toBe("womens-light-heavyweight");
  });
});

describe("winChance", () => {
  it("is even at the same number, ten to one 900 points up, and mirrored", () => {
    expect(winChance(1500, 1500)).toBe(0.5);
    expect(winChance(2400, 1500)).toBeCloseTo(10 / 11);
    expect(winChance(1500, 1700) + winChance(1700, 1500)).toBeCloseTo(1);
  });
});
