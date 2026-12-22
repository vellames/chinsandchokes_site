import { describe, expect, it } from "vitest";
import { eventImportSchema } from "./event-import";

const stats = {
  knockdowns: 0,
  significantLanded: 5,
  significantAttempted: 9,
  headLanded: 5,
  bodyLanded: 0,
  legLanded: 0,
  takedownsLanded: 0,
  takedownsAttempted: 0,
  submissionAttempts: 0,
  controlSeconds: 0,
};
const fight = {
  sourceId: 1,
  slug: "a-vs-b",
  position: 1,
  weightClass: "Lightweight",
  isTitle: false,
  scheduledRounds: 3,
  a: 10,
  b: 11,
  method: "ko_tko",
  methodDetail: "Punches",
  winner: "a",
  endRound: 1,
  endSecond: 58,
  referee: null,
  deductions: [],
  aiTotalA: null,
  aiTotalB: null,
  aiDisagrees: false,
  rounds: [{ number: 1, seconds: 58, groundSeconds: 0, stats: { a: stats, b: stats }, takedowns: [], ai: null }],
  scores: [],
};
const body = (over: object = {}) => ({
  event: { sourceId: 1, slug: "ufc-1", name: "UFC 1", date: "2026-05-09", venue: null, city: null, country: null, fights: [{ ...fight, ...over }] },
  fighters: [10, 11].map((sourceId) => ({ sourceId, slug: `f-${sourceId}`, name: "F", shortName: "F" })),
  judges: [],
});

describe("eventImportSchema", () => {
  it("accepts a finished event", () => {
    expect(eventImportSchema.safeParse(body()).success).toBe(true);
  });

  it("refuses fighters or judges that are not in the lists", () => {
    const result = eventImportSchema.safeParse(body({ b: 99, scores: [{ judge: 7, round: 1, a: 10, b: 9 }] }));
    expect(result.error?.issues[0]?.message).toBe("Not in the lists: fighter 99, judge 7");
  });

  it("refuses impossible values", () => {
    for (const over of [{ slug: "A vs B" }, { method: "robbery" }, { endSecond: 301 }, { rounds: [] }]) {
      expect(eventImportSchema.safeParse(body(over)).success).toBe(false);
    }
  });
});
