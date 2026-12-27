import { CHARACTER_MAP } from "../data/characters";
import { EPISODE_MAP, EPISODES } from "../data/episodes";
import { LOCATION_MAP } from "../data/locations";
import { CHARACTERS_EN } from "../i18n/charactersI18n";
import { EPISODES_EN } from "../i18n/episodesI18n";
import { EVENTS_EN, EVENTS_JA } from "../i18n/eventsI18n";
import { LOCATIONS_EN } from "../i18n/locationsI18n";
import type {
  FilterState,
  Location,
  StoryEvent,
  WorkKind,
} from "../types/tamako";

export const DEFAULT_FILTER_STATE: FilterState = {
  work: "all",
  episodeIds: [],
  characterIds: [],
  charMatch: "or",
  query: "",
};

export function hasActiveFilters(filter: FilterState): boolean {
  return (
    filter.work !== "all" ||
    filter.episodeIds.length > 0 ||
    filter.characterIds.length > 0 ||
    filter.query.trim().length > 0
  );
}

export function eventMatchesCharacters(
  event: StoryEvent,
  characterIds: string[],
  mode: "or" | "and"
): boolean {
  if (characterIds.length === 0) return true;
  if (mode === "and") {
    return characterIds.every((id) => event.characterIds.includes(id));
  }
  return characterIds.some((id) => event.characterIds.includes(id));
}

export function eventMatchesWorkAndEpisodes(
  event: StoryEvent,
  work: "all" | WorkKind,
  episodeIds: string[]
): boolean {
  const ep = EPISODE_MAP[event.episodeId];
  if (!ep) return false;
  if (work !== "all" && ep.kind !== work) return false;
  if (episodeIds.length > 0 && !episodeIds.includes(event.episodeId)) {
    return false;
  }
  return true;
}

export function eventMatchesQuery(event: StoryEvent, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;

  const ep = EPISODE_MAP[event.episodeId];
  const stageLoc = LOCATION_MAP[event.worldStageId];
  const arcadeLoc = event.arcadeLocationId
    ? LOCATION_MAP[event.arcadeLocationId]
    : undefined;
  const kyotoLoc = event.kyotoLocationId
    ? LOCATION_MAP[event.kyotoLocationId]
    : undefined;

  const charNames = event.characterIds
    .map((id) => {
      const c = CHARACTER_MAP[id];
      const cEn = CHARACTERS_EN[id]?.name ?? "";
      return c ? `${c.nameZh} ${c.nameJa} ${cEn}` : cEn;
    })
    .join(" ");

  const evEn = EVENTS_EN[event.id];
  const evJa = EVENTS_JA[event.id];
  const epEn = EPISODES_EN[event.episodeId];
  const stageEn = LOCATIONS_EN[event.worldStageId]?.name ?? "";
  const arcadeEn = event.arcadeLocationId
    ? LOCATIONS_EN[event.arcadeLocationId]?.name ?? ""
    : "";
  const kyotoEn = event.kyotoLocationId
    ? LOCATIONS_EN[event.kyotoLocationId]?.name ?? ""
    : "";

  const haystack = [
    event.titleZh,
    event.titleJa,
    evEn?.title ?? "",
    evJa?.title ?? "",
    event.sceneBadge,
    evEn?.sceneBadge ?? "",
    event.summaryZh,
    evEn?.summary ?? "",
    evJa?.summary ?? "",
    event.quoteZh ?? "",
    event.quoteJa ?? "",
    evEn?.quoteTranslated ?? "",
    event.staffNoteZh,
    event.tags.join(" "),
    evEn?.tags.join(" ") ?? "",
    evJa?.tags.join(" ") ?? "",
    ep?.shortLabel ?? "",
    ep?.titleZh ?? "",
    ep?.titleJa ?? "",
    epEn?.shortLabel ?? "",
    epEn?.title ?? "",
    stageLoc?.nameZh ?? "",
    stageLoc?.nameJa ?? "",
    stageEn,
    arcadeLoc?.nameZh ?? "",
    arcadeLoc?.nameJa ?? "",
    arcadeEn,
    kyotoLoc?.nameZh ?? "",
    kyotoLoc?.nameJa ?? "",
    kyotoEn,
    charNames,
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(q);
}

export function filterEvents(
  events: StoryEvent[],
  filter: FilterState
): StoryEvent[] {
  return events
    .filter(
      (event) =>
        eventMatchesWorkAndEpisodes(event, filter.work, filter.episodeIds) &&
        eventMatchesCharacters(event, filter.characterIds, filter.charMatch) &&
        eventMatchesQuery(event, filter.query)
    )
    .sort((a, b) => a.order - b.order);
}

/**
 * Counts events per episode taking character + query + work filters into account.
 */
export function countByEpisode(
  events: StoryEvent[],
  filter: FilterState
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const ep of EPISODES) {
    counts[ep.id] = 0;
  }
  for (const event of events) {
    if (
      eventMatchesCharacters(event, filter.characterIds, filter.charMatch) &&
      eventMatchesQuery(event, filter.query)
    ) {
      counts[event.episodeId] = (counts[event.episodeId] ?? 0) + 1;
    }
  }
  return counts;
}

/**
 * Counts events per character taking work + episode + query filters into account.
 */
export function countByCharacter(
  events: StoryEvent[],
  filter: FilterState
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const event of events) {
    if (
      eventMatchesWorkAndEpisodes(event, filter.work, filter.episodeIds) &&
      eventMatchesQuery(event, filter.query)
    ) {
      for (const cid of event.characterIds) {
        counts[cid] = (counts[cid] ?? 0) + 1;
      }
    }
  }
  return counts;
}

export function getStageEvents(
  events: StoryEvent[],
  stageId: string
): StoryEvent[] {
  return events.filter((event) => event.worldStageId === stageId);
}

export interface UnfoldedPinPosition {
  event: StoryEvent;
  x: number;
  y: number;
  anchorX: number;
  anchorY: number;
}

const FAN_PATTERNS: Record<number, [number, number][]> = {
  1: [[0, 0]],
  2: [
    [-0.78, -0.22],
    [0.78, 0.22],
  ],
  3: [
    [0, -0.78],
    [-0.78, 0.44],
    [0.78, 0.44],
  ],
  4: [
    [-0.74, -0.56],
    [0.74, -0.56],
    [-0.74, 0.56],
    [0.74, 0.56],
  ],
  5: [
    [0, -0.84],
    [-0.86, -0.18],
    [0.86, -0.18],
    [-0.6, 0.68],
    [0.6, 0.68],
  ],
  6: [
    [-0.74, -0.76],
    [0.74, -0.76],
    [-0.96, 0],
    [0.96, 0],
    [-0.74, 0.76],
    [0.74, 0.76],
  ],
};

/**
 * Computes collision-free world coordinates for unfolded scene pins belonging
 * to a single stage so multiple scenes inside the same shop/school stay distinct.
 */
export function computeUnfoldedPinPositions(
  stage: Location,
  stageEvents: StoryEvent[],
  viewScale = 1
): UnfoldedPinPosition[] {
  const anchor = stage.worldCoord;
  if (!anchor || stageEvents.length === 0) return [];

  const spreadBoost =
    viewScale > 0 && viewScale < 0.88
      ? Math.min(1.88, 0.88 / Math.max(0.35, viewScale))
      : 1;
  const radius = (stage.pinFanRadius ?? 86) * spreadBoost;
  const preset = FAN_PATTERNS[stageEvents.length];

  return stageEvents.map((event, idx) => {
    let dx = 0;
    let dy = 0;
    if (preset && preset[idx]) {
      dx = Math.round(preset[idx][0] * radius);
      dy = Math.round(preset[idx][1] * radius);
    } else if (stageEvents.length > 1) {
      const angle = (idx / stageEvents.length) * Math.PI * 2 - Math.PI / 2;
      dx = Math.round(Math.cos(angle) * radius * 1.15);
      dy = Math.round(Math.sin(angle) * radius * 1.15);
    }
    const x = Math.max(90, Math.min(2310, anchor.x + dx));
    const y = Math.max(90, Math.min(1510, anchor.y + dy));
    return {
      event,
      x,
      y,
      anchorX: anchor.x,
      anchorY: anchor.y,
    };
  });
}
