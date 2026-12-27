import { describe, expect, it } from "vitest";
import { CHARACTER_MAP, CHARACTERS } from "../data/characters";
import { EPISODE_MAP, EPISODES } from "../data/episodes";
import { STORY_EVENTS } from "../data/events";
import {
  LOCATION_MAP,
  LOCATIONS,
  WORLD_HEIGHT,
  WORLD_STAGES,
  WORLD_WIDTH,
  ZONE_CAMERA_PRESETS,
} from "../data/locations";

const PUBLIC_IMAGE_FILES = new Set(
  Object.keys(import.meta.glob("/public/images/**/*.webp")).map((p) =>
    p.replace(/^\/public/, "")
  )
);

function assertPublicAssetExists(assetUrl: string, label: string) {
  expect(
    assetUrl.startsWith("/images/"),
    `${label} should start with /images/`
  ).toBe(true);
  expect(
    PUBLIC_IMAGE_FILES.has(assetUrl),
    `missing file in public/ for ${label}: ${assetUrl}`
  ).toBe(true);
}

describe("Tamako Story World Map v3 dataset & assets integrity", () => {
  it("includes the 2.5D illustrated world map WebP and all curated stills/avatars", () => {
    assertPublicAssetExists(
      "/images/map/tamako-world-25d.webp",
      "2.5D illustrated world map artwork"
    );

    expect(EPISODES).toHaveLength(14);
    for (const ep of EPISODES) {
      assertPublicAssetExists(ep.stillUrl, `episode ${ep.id} stillUrl`);
      const count = STORY_EVENTS.filter((ev) => ev.episodeId === ep.id).length;
      expect(count, `episode ${ep.id} should have >=1 event`).toBeGreaterThanOrEqual(1);
    }
  });

  it("validates all 22 characters, real avatar images, and event appearances", () => {
    expect(CHARACTERS).toHaveLength(22);
    for (const ch of CHARACTERS) {
      assertPublicAssetExists(ch.avatarUrl, `character ${ch.id} avatarUrl`);
      const appearances = STORY_EVENTS.filter((ev) =>
        ev.characterIds.includes(ch.id)
      ).length;
      expect(
        appearances,
        `character ${ch.id} should appear in >= 1 event`
      ).toBeGreaterThanOrEqual(1);
    }
  });

  it("validates every one of the 43 events resolves to a calibrated world stage & real still", () => {
    const orders = new Set<number>();
    const ids = new Set<string>();
    const stageMap = new Set(WORLD_STAGES.map((s) => s.id));

    for (const ev of STORY_EVENTS) {
      expect(ids.has(ev.id), `duplicate event id ${ev.id}`).toBe(false);
      ids.add(ev.id);

      expect(orders.has(ev.order), `duplicate order ${ev.order}`).toBe(false);
      orders.add(ev.order);

      assertPublicAssetExists(ev.stillUrl, `event ${ev.id} stillUrl`);
      expect(EPISODE_MAP[ev.episodeId], `missing episode ${ev.episodeId}`).toBeDefined();

      expect(
        stageMap.has(ev.worldStageId),
        `event ${ev.id} references unknown or non-world stage ${ev.worldStageId}`
      ).toBe(true);

      const stage = LOCATION_MAP[ev.worldStageId];
      expect(stage.worldCoord).toBeDefined();
      expect(stage.worldCoord!.x).toBeGreaterThan(0);
      expect(stage.worldCoord!.x).toBeLessThan(WORLD_WIDTH);
      expect(stage.worldCoord!.y).toBeGreaterThan(0);
      expect(stage.worldCoord!.y).toBeLessThan(WORLD_HEIGHT);

      expect(ev.characterIds.length).toBeGreaterThan(0);
      for (const cid of ev.characterIds) {
        expect(CHARACTER_MAP[cid], `missing character ${cid}`).toBeDefined();
      }
    }
  });

  it("ensures every world stage has >=1 story event, real image, and valid zone preset", () => {
    expect(WORLD_STAGES.length).toBeGreaterThanOrEqual(24);

    for (const stage of WORLD_STAGES) {
      const count = STORY_EVENTS.filter(
        (ev) => ev.worldStageId === stage.id
      ).length;
      expect(count, `stage ${stage.id} should have >=1 event`).toBeGreaterThanOrEqual(1);
      expect(stage.worldZone).toBeDefined();
      expect(ZONE_CAMERA_PRESETS[stage.worldZone!]).toBeDefined();
    }

    for (const loc of LOCATIONS) {
      assertPublicAssetExists(loc.imageUrl, `location ${loc.id} imageUrl`);
      for (const cid of loc.ownerCharacterIds ?? []) {
        expect(CHARACTER_MAP[cid], `invalid owner ${cid} on ${loc.id}`).toBeDefined();
      }
    }
  });
});
