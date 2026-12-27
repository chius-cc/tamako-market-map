import { CHARACTER_MAP } from "../data/characters";
import { EPISODE_MAP } from "../data/episodes";
import { STORY_EVENT_MAP } from "../data/events";
import type {
  FilterState,
  Locale,
  WorkKind,
  WorldZone,
} from "../types/tamako";
import { DEFAULT_FILTER_STATE } from "./filter";

export interface UrlSyncState {
  lang: Locale | null;
  zone: WorldZone;
  filter: FilterState;
  eventId: string | null;
}

export function isValidLocale(raw: string | null | undefined): raw is Locale {
  return raw === "zh" || raw === "en" || raw === "ja";
}

export function isValidZone(raw: string | null | undefined): raw is WorldZone {
  return (
    raw === "all" ||
    raw === "arcade" ||
    raw === "kamogawa" ||
    raw === "school" ||
    raw === "station" ||
    raw === "postcards"
  );
}

export function parseUrlState(search: string): UrlSyncState {
  const params = new URLSearchParams(search);
  const rawLang = params.get("lang");
  const lang: Locale | null = isValidLocale(rawLang) ? rawLang : null;

  const rawZone = params.get("zone");
  // Backwards compatibility with legacy ?view=kyoto
  const zone: WorldZone = isValidZone(rawZone)
    ? rawZone
    : params.get("view") === "kyoto"
      ? "kamogawa"
      : "all";

  const rawWork = params.get("work");
  const work: "all" | WorkKind =
    rawWork === "tv" || rawWork === "movie" || rawWork === "short"
      ? rawWork
      : "all";

  const rawEp = params.get("ep") ?? "";
  const episodeIds = rawEp
    .split(",")
    .map((s) => s.trim())
    .filter((id) => Boolean(EPISODE_MAP[id]));

  const rawChar = params.get("char") ?? "";
  const characterIds = rawChar
    .split(",")
    .map((s) => s.trim())
    .filter((id) => Boolean(CHARACTER_MAP[id]));

  const charMatch = params.get("match") === "and" ? "and" : "or";
  const query = params.get("q") ?? "";

  const rawEvent = params.get("event");
  const eventId = rawEvent && STORY_EVENT_MAP[rawEvent] ? rawEvent : null;

  return {
    lang,
    zone,
    filter: {
      work,
      episodeIds,
      characterIds,
      charMatch,
      query,
    },
    eventId,
  };
}

export function serializeUrlState(
  state: Omit<UrlSyncState, "lang"> & { lang?: Locale }
): string {
  const params = new URLSearchParams();
  if (state.lang && state.lang !== "zh") {
    params.set("lang", state.lang);
  }
  if (state.zone !== "all") {
    params.set("zone", state.zone);
  }
  if (state.filter.work !== DEFAULT_FILTER_STATE.work) {
    params.set("work", state.filter.work);
  }
  if (state.filter.episodeIds.length > 0) {
    params.set("ep", state.filter.episodeIds.join(","));
  }
  if (state.filter.characterIds.length > 0) {
    params.set("char", state.filter.characterIds.join(","));
  }
  if (state.filter.charMatch !== DEFAULT_FILTER_STATE.charMatch) {
    params.set("match", state.filter.charMatch);
  }
  if (state.filter.query.trim()) {
    params.set("q", state.filter.query.trim());
  }
  if (state.eventId) {
    params.set("event", state.eventId);
  }
  const str = params.toString();
  return str ? `?${str}` : "";
}
