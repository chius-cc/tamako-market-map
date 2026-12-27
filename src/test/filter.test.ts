import { describe, expect, it } from "vitest";
import { STORY_EVENTS } from "../data/events";
import {
  LOCATION_MAP,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from "../data/locations";
import {
  computeUnfoldedPinPositions,
  countByCharacter,
  countByEpisode,
  DEFAULT_FILTER_STATE,
  filterEvents,
  getStageEvents,
} from "../lib/filter";
import { parseUrlState, serializeUrlState } from "../lib/urlState";

describe("Event filtering, pin fan unfolding & URL state synchronization", () => {
  it("returns all 43 events sorted chronologically under default filter", () => {
    const res = filterEvents(STORY_EVENTS, DEFAULT_FILTER_STATE);
    expect(res).toHaveLength(STORY_EVENTS.length);
    for (let i = 1; i < res.length; i++) {
      expect(res[i].order).toBeGreaterThan(res[i - 1].order);
    }
  });

  it("supports single-click episode selection", () => {
    const ep09 = filterEvents(STORY_EVENTS, {
      ...DEFAULT_FILTER_STATE,
      episodeIds: ["ep09"],
    });
    expect(ep09).toHaveLength(3);
    expect(ep09.every((e) => e.episodeId === "ep09")).toBe(true);

    const movie = filterEvents(STORY_EVENTS, {
      ...DEFAULT_FILTER_STATE,
      episodeIds: ["movie"],
    });
    expect(movie).toHaveLength(7);
  });

  it("filters by multiple characters in OR and AND (co-star) modes", () => {
    const orRes = filterEvents(STORY_EVENTS, {
      ...DEFAULT_FILTER_STATE,
      characterIds: ["mochizou", "shiori"],
      charMatch: "or",
    });
    const andRes = filterEvents(STORY_EVENTS, {
      ...DEFAULT_FILTER_STATE,
      characterIds: ["mochizou", "tamako"],
      charMatch: "and",
    });
    expect(orRes.length).toBeGreaterThan(andRes.length);
    expect(andRes.length).toBeGreaterThanOrEqual(8);
    expect(
      andRes.every(
        (e) =>
          e.characterIds.includes("mochizou") &&
          e.characterIds.includes("tamako")
      )
    ).toBe(true);
  });

  it("computes collision-free unfolded pin coordinates within the 2400x1600 canvas", () => {
    const tamaya = LOCATION_MAP["tamaya-shop"];
    const tamayaEvents = getStageEvents(STORY_EVENTS, "tamaya-shop");
    expect(tamayaEvents).toHaveLength(5);

    const unfolded = computeUnfoldedPinPositions(tamaya, tamayaEvents);
    expect(unfolded).toHaveLength(5);

    for (let i = 0; i < unfolded.length; i++) {
      const a = unfolded[i];
      expect(a.x).toBeGreaterThan(0);
      expect(a.x).toBeLessThan(WORLD_WIDTH);
      expect(a.y).toBeGreaterThan(0);
      expect(a.y).toBeLessThan(WORLD_HEIGHT);
      for (let j = i + 1; j < unfolded.length; j++) {
        const b = unfolded[j];
        expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThanOrEqual(85);
      }
    }
  });

  it("computes episode and character counts accurately", () => {
    const epCounts = countByEpisode(STORY_EVENTS, {
      ...DEFAULT_FILTER_STATE,
      characterIds: ["choi"],
    });
    expect(epCounts.ep07).toBeGreaterThan(0);
    expect(epCounts.ep01).toBe(0);

    const charCounts = countByCharacter(STORY_EVENTS, {
      ...DEFAULT_FILTER_STATE,
      episodeIds: ["movie"],
    });
    expect(charCounts.tamako).toBe(7);
    expect(charCounts.mochizou).toBeGreaterThanOrEqual(4);
  });

  it("serializes and parses ?zone= and ?view=kyoto backwards-compatibly", () => {
    const serialized = serializeUrlState({
      zone: "kamogawa",
      filter: {
        work: "all",
        episodeIds: ["movie"],
        characterIds: ["tamako", "mochizou"],
        charMatch: "and",
        query: "鸭川",
      },
      eventId: "ev-m03-kamogawa-confession",
    });

    const parsed = parseUrlState(serialized);
    expect(parsed.zone).toBe("kamogawa");
    expect(parsed.filter.episodeIds).toEqual(["movie"]);
    expect(parsed.filter.characterIds).toEqual(["tamako", "mochizou"]);
    expect(parsed.filter.charMatch).toBe("and");
    expect(parsed.filter.query).toBe("鸭川");
    expect(parsed.eventId).toBe("ev-m03-kamogawa-confession");

    // Legacy URL backwards compatibility
    const legacy = parseUrlState("?view=kyoto&ep=ep09,nope&event=missing");
    expect(legacy.zone).toBe("kamogawa");
    expect(legacy.filter.episodeIds).toEqual(["ep09"]);
    expect(legacy.eventId).toBeNull();
  });
});
