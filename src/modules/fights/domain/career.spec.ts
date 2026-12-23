import { describe, expect, it } from "vitest";
import { aFight, aRound } from "../testing/in-memory-fight-repository";
import { agreementOf, averages, divisionOf, eloPoints, eloSummary, feet, proRecord, recordLine, recordsByPromotion, timeline, waysTo } from "./career";
import type { AnalysedFight, CareerBout } from "./fighter";

const on = (date: string, over: Parameters<typeof aFight>[0] = {}, corner: "a" | "b" = "a"): AnalysedFight => {
  const fight = aFight(over);
  return { fight: { ...fight, event: { ...fight.event, date, ...over.event && { promotion: over.event.promotion } } }, corner, rounds: fight.rounds, elo: null };
};
const bout = (date: string, over: Partial<CareerBout> = {}): CareerBout => ({
  date,
  opponent: { name: "Cia Costa", slug: null },
  eventName: "Local Show 1",
  result: "win",
  method: "ko_tko",
  endRound: 1,
  endSecond: 60,
  ...over,
});

describe("records", () => {
  it("reads wins, losses, then draws and no contests only when there are any", () => {
    expect(recordLine({ wins: 16, losses: 1, draws: 0, noContests: 0 })).toBe("16–1");
    expect(recordLine({ wins: 36, losses: 19, draws: 1, noContests: 1 })).toBe("36–19–1 (1 no contest)");
  });

  it("adds the fights that came after the published record", () => {
    const record = { wins: 10, losses: 2, draws: 0, noContests: 0, date: "2026-06-01" };
    const fights = [on("2026-07-01", { winner: "a" }), on("2026-06-01", { winner: "a" }), on("2026-08-01", { method: "draw", winner: null })];
    expect(proRecord({ record, fights })).toEqual({ wins: 11, losses: 2, draws: 1, noContests: 0 });
    expect(proRecord({ record: null, fights })).toBeNull();
  });

  it("keeps promotions apart", () => {
    const event = { ...aFight().event, promotion: { slug: "contender-series", shortName: "Contender Series" } };
    const fights = [on("2026-07-01", { winner: "a" }), on("2026-06-01", { winner: "b" }), on("2025-06-01", { winner: "a", event })];
    expect(recordsByPromotion(fights).map(({ promotion, record }) => [promotion.shortName, recordLine(record)])).toEqual([
      ["UFC", "1–1"],
      ["Contender Series", "1–0"],
    ]);
  });
});

describe("timeline", () => {
  it("lists a fight once when the other source has it on the next day, newest first", () => {
    const fights = [on("2026-05-09")];
    const entries = timeline({ fights, bouts: [bout("2026-05-10"), bout("2024-01-01"), bout("2026-06-01")] });
    expect(entries.map((e) => [e.kind, e.date])).toEqual([
      ["bout", "2026-06-01"],
      ["fight", "2026-05-09"],
      ["bout", "2024-01-01"],
    ]);
  });
});

describe("numbers", () => {
  it("averages strikes per minute and leaves out what nobody measured", () => {
    const mine = { significantLanded: 20, significantAttempted: 40, takedownsLanded: 1, takedownsAttempted: 2, controlSeconds: 60 };
    const theirs = { significantLanded: 10 };
    const measured = on("2026-05-09", { rounds: [aRound(1, "a", { a: mine, b: theirs })] });
    const unmeasured = on("1996-05-09", { rounds: [{ ...aRound(1, null, { a: { ...mine, controlSeconds: null }, b: theirs }), seconds: 300 }] });
    expect(averages([measured, unmeasured])).toEqual({
      landed: 4,
      absorbed: 2,
      accuracy: 0.5,
      takedowns: 3,
      takedownAccuracy: 0.5,
      control: 0.2,
      minutes: 10,
    });
  });

  it("leaves control out when it was measured in less than half of the time", () => {
    const old = (date: string) => on(date, { rounds: [aRound(1, null, { a: { controlSeconds: null } })] });
    expect(averages([on("2006-05-27", { rounds: [aRound(1, null)] }), old("1994-03-11"), old("1994-09-09")])?.control).toBeNull();
  });

  it("names the division from the latest fight at a fixed weight", () => {
    expect(divisionOf([on("2026-05-09", { weightClass: "Catchweight" }), on("2025-05-09", { weightClass: "Welterweight" })])).toBe("Welterweight");
    expect(divisionOf([on("2026-05-09", { weightClass: "Catchweight" })])).toBe("Catchweight");
    expect(divisionOf([])).toBeNull();
  });

  it("says nothing about a career of a few minutes", () => {
    expect(averages([on("2026-05-09", { rounds: [{ ...aRound(1, null), seconds: 200 }] })])).toBeNull();
    expect(averages([on("1996-05-09", { rounds: [{ ...aRound(1, null), seconds: null }] })])).toBeNull();
  });

  it("counts wins by method and how often the AI judge agreed", () => {
    const fights = [on("2026-05-09"), on("2026-04-09", {}, "b"), on("2026-03-09", { method: "submission", winner: "a", ai: null })];
    expect(waysTo("win", fights)).toEqual({ ko_tko: 0, submission: 1, decision: 1, dq: 0 });
    expect(waysTo("loss", fights)).toEqual({ ko_tko: 0, submission: 0, decision: 1, dq: 0 });
    expect(agreementOf(fights)).toEqual({ decisions: 2, sameWinner: 0 });
  });

  it("writes heights in feet and inches", () => {
    expect(feet(77)).toBe("6′5″");
    expect(feet(71.6)).toBe("6′0″");
  });
});

describe("Elo", () => {
  // Newest first, as on the profile: a win, a loss, a no contest that didn't count.
  const fights = [
    { ...on("2026-05-09", { winner: "a" }), elo: { before: 1640, after: 1700 } },
    on("2026-01-09", { method: "no_contest", winner: null }),
    { ...on("2025-05-09", { winner: "b" }), elo: { before: 1750, after: 1650 } },
    { ...on("2024-05-09", { winner: "a" }), elo: { before: 1500, after: 1750 } },
  ];
  const points = eloPoints(fights);
  const rating = { elo: 1720, asOf: "2026-12-12", active: true, retired: false, division: "Lightweight", divisionRank: 1, poundForPoundRank: 1 };

  it("lists the nights that counted, oldest first", () => {
    expect(points.map((p) => [p.date, p.elo, p.change, p.result])).toEqual([
      ["2024-05-09", 1750, 250, "win"],
      ["2025-05-09", 1650, -100, "loss"],
      ["2026-05-09", 1700, 60, "win"],
    ]);
  });

  it("shows today's number while active and the last fight's number afterwards", () => {
    expect(eloSummary(rating, points)).toEqual({ elo: 1720, peak: 1750, peakDate: "2024-05-09", afterLast: 1700, lastDate: "2026-05-09" });
    expect(eloSummary({ ...rating, active: false }, points)?.elo).toBe(1700);
    expect(eloSummary({ ...rating, elo: 1800 }, points)).toMatchObject({ peak: 1800, peakDate: null });
    expect(eloSummary(rating, [])).toBeNull();
  });
});
