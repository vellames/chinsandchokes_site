import { describe, expect, it } from "vitest";
import { aCard, aFight, aFighter, anElo, aRanked, aRound } from "../testing/in-memory-fight-repository";
import { careerHeadline, disagreementHeadline, disagreementText, eventHeadline, lead } from "./headlines";

describe("home headlines", () => {
  it("measures the lead, and says nothing about a tie", () => {
    expect(lead([aRanked("Ana Alves", { elo: 2814 }), aRanked("Bia Braga", { elo: 2621 })])).toBe(193);
    expect(lead([aRanked("Ana Alves"), aRanked("Bia Braga")])).toBeNull();
    expect(lead([])).toBeNull();
  });

  it("prefers whoever passed the loser, highest on the card, over a bigger climb", () => {
    const climb = aFight({ winner: "a", position: 3, fighters: { a: aFighter("Cia Costa"), b: aFighter("Dora Dias") }, elo: anElo([1500, 1700], [1500, 1400]) });
    const pass = aFight({ winner: "b", elo: anElo([1600, 1500], [1500, 1550]) });
    const lower = aFight({ ...pass, position: 7, fighters: climb.fighters });
    expect(eventHeadline([lower, climb, pass])).toBe("Bia Braga just passed Ana Alves");
    expect(eventHeadline([climb])).toBe("Cia Costa gained 200 points");
    expect(eventHeadline([aFight()])).toBeNull();
  });

  it("counts the judges who had the winner", () => {
    const three = aFight({ scorecards: [aCard("One", "abb"), aCard("Two", "abb"), aCard("Three", "abb")] });
    expect(disagreementHeadline(three)).toBe("All three judges had Braga. Our AI judge had Alves.");
    expect(disagreementHeadline(aFight())).toBe("Two judges had Braga. Our AI judge had Alves.");
    expect(disagreementHeadline(aFight({ scorecards: [] }))).toBe("The judges had Braga. Our AI judge had Alves.");
    expect(disagreementHeadline(aFight({ ai: { a: 28, b: 29 } }))).toBeNull();
  });

  it("points at the round that made the difference", () => {
    const text = disagreementText(aFight({ rounds: [aRound(1, "a"), aRound(2, "b"), { ...aRound(3, "a"), ai: { winner: "a", score: { a: 10, b: 9 }, confidence: 0.57, factors: [] } }] }));
    expect(text).toMatch(/^Round 3 made the difference\..*Our AI judge gave it to Alves and was only 57% sure\.$/);
    expect(disagreementText(aFight({ rounds: [aRound(1, "b"), aRound(2, "b"), aRound(3, "a")] }))).toBe("It saw rounds 1 and 3 differently from most of the judges.");
    expect(disagreementText(aFight({ rounds: [aRound(1, "a")] }))).toBeNull();
  });

  it("places today's number against the peak", () => {
    const summary = { elo: 1700, peak: 1750, peakDate: "2024-05-09", afterLast: 1700, lastDate: "2026-05-09" };
    expect(careerHeadline(summary, true, (d) => d)).toBe("50 points below the peak of 2024-05-09");
    expect(careerHeadline(summary, false, (d) => d)).toBe("The peak: 1750, on 2024-05-09");
    expect(careerHeadline({ ...summary, elo: 1800, peak: 1800, peakDate: null }, true, (d) => d)).toBe("At the highest point of the career");
  });
});
