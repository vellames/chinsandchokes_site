import { describe, expect, it } from "vitest";
import { InMemoryFightRepository, UFC, aFight, aFighter, anElo, aProfile, aRanked } from "../testing/in-memory-fight-repository";
import { FIGHT_PAGE_SIZE, createFightService, parseFilter, parseLetter, parseName, yearsOf } from "./fight-service";

const service = (...fights: ReturnType<typeof aFight>[]) => createFightService({ repository: new InMemoryFightRepository(fights) });
const event = (slug: string, date: string) => ({ slug, name: slug, date, venue: null, city: null, promotion: UFC });

describe("getHub", () => {
  it("is empty before the first import", async () => {
    const hub = await service().getHub();
    expect(hub.latest).toBeNull();
    expect(await service().getHome()).toEqual({ leaders: null, rankings: null, peaks: [], moves: null, disagreement: null });
  });

  it("opens on the newest card and counts how often the AI judge agreed", async () => {
    const old = aFight({ event: event("old", "2026-01-01") });
    const recent = aFight({ event: event("new", "2026-02-01"), winner: "a", aiDisagrees: false });
    const hub = await service(old, recent).getHub();
    expect(hub.latest?.fights.map((f) => f.id)).toEqual([recent.id]);
    expect(hub.disagreements.map((f) => f.id)).toEqual([old.id]);
    expect(hub.agreement).toEqual({ decisions: 2, sameWinner: 1 });
  });
});

describe("getHome", () => {
  const rated = (date: string, slug: string, over: Parameters<typeof aFight>[0] = {}) =>
    aFight({ event: event(slug, date), aiDisagrees: false, elo: anElo([1500, 1450], [1500, 1600]), ...over });

  it("shows the newest card that has ratings", async () => {
    const [fresh, old] = [rated("2026-03-01", "fresh", { elo: null }), rated("2026-02-01", "old")];
    const { moves } = await service(fresh, old).getHome();
    expect([moves?.event.slug, moves?.top.map((f) => f.id)]).toEqual(["old", [old.id]]);
  });

  it("prefers a title fight for the scorecard and doesn't repeat it", async () => {
    const [plain, title] = [aFight(), aFight({ isTitle: true })];
    const { disagreement } = await service(plain, title).getHome();
    expect(disagreement?.feature.id).toBe(title.id);
    expect(disagreement?.more.map((f) => f.id)).toEqual([plain.id]);
  });

  it("draws the leaders' history and lists one peak per fighter", async () => {
    const fights = [rated("2026-03-01", "two", { elo: anElo([1450, 1400], [1600, 1700]) }), rated("2026-02-01", "one")];
    const repository = new InMemoryFightRepository(fights, [], [aRanked("Bia Braga")]);
    const home = await createFightService({ repository }).getHome();
    expect(home.leaders?.history).toEqual([{ slug: "bia-braga", points: [{ date: "2026-02-01", elo: 1600 }, { date: "2026-03-01", elo: 1700 }] }]);
    expect(home.peaks.map((p) => [p.fighter.name, p.elo])).toEqual([["Bia Braga", 1700], ["Ana Alves", 1450]]);
  });
});

describe("getFight and getEvent", () => {
  it("returns the rest of the card, and null for unknown or malformed addresses", async () => {
    const [one, two] = [aFight(), aFight()];
    const svc = service(one, two);
    expect((await svc.getFight("ufc-1", one.slug))?.more.map((f) => f.id)).toEqual([two.id]);
    expect(await svc.getFight("ufc-1", "missing")).toBeNull();
    expect(await svc.getFight("../etc", one.slug)).toBeNull();
    expect(await svc.getEvent("nope")).toBeNull();
    expect((await svc.getEvent("ufc-1"))?.fights).toHaveLength(2);
  });
});

describe("search", () => {
  it("combines name and filter, and refuses pages past the end", async () => {
    const finish = aFight({ method: "ko_tko", aiDisagrees: false, fighters: { a: aFighter("Max Holloway"), b: aFighter("Rob Font") } });
    const svc = service(finish, ...Array.from({ length: FIGHT_PAGE_SIZE }, () => aFight()));
    expect((await svc.search("holloway", "finishes", 1))?.items.map((f) => f.id)).toEqual([finish.id]);
    expect((await svc.search("holloway", "decisions", 1))?.total).toBe(0);
    expect((await svc.search(null, "all", 2))?.items).toHaveLength(1);
    expect(await svc.search(null, "all", 3)).toBeNull();
  });

  it("cleans up what people type", () => {
    expect(parseName("  max   holloway ")).toBe("max holloway");
    expect(parseName("   ")).toBeNull();
    expect(parseName("x".repeat(500))).toHaveLength(60);
    expect(parseFilter("finishes")).toBe("finishes");
    expect(parseFilter("drop table")).toBe("all");
  });
});

describe("fighters", () => {
  const svc = createFightService({ repository: new InMemoryFightRepository([], [aProfile("Bia Braga"), aProfile("Ana Alves")]) });

  it("finds one by address and lists them by name or first letter", async () => {
    expect((await svc.getFighter("ana-alves"))?.name).toBe("Ana Alves");
    await expect(svc.getFighter("../secrets")).resolves.toBeNull();
    expect((await svc.searchFighters(null, null, 1))?.items.map((f) => f.name)).toEqual(["Ana Alves", "Bia Braga"]);
    expect((await svc.searchFighters("braga", null, 1))?.total).toBe(1);
    expect((await svc.searchFighters(null, "a", 1))?.total).toBe(1);
    await expect(svc.searchFighters(null, null, 2)).resolves.toBeNull();
  });

  it("only takes one plain letter", () => {
    expect([parseLetter("b"), parseLetter("B"), parseLetter("ab"), parseLetter(["b"]), parseLetter(undefined)]).toEqual(["b", null, null, null, null]);
  });
});

describe("yearsOf", () => {
  it("lists each year once", async () => {
    const events = await service(aFight({ event: event("x", "2025-01-01") }), aFight({ event: event("y", "2026-01-01") }), aFight({ event: event("z", "2026-02-01") })).getEvents();
    expect(yearsOf(events)).toEqual(["2026", "2025"]);
  });
});
