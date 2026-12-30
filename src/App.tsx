import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CharacterFilterBar } from "./components/CharacterFilterBar";
import { EpisodeTimelineBar } from "./components/EpisodeTimelineBar";
import { MenuOverlay } from "./components/MenuOverlay";
import { ScenePopover } from "./components/ScenePopover";
import { TopHudBar } from "./components/TopHudBar";
import {
  resolveEventWorldCoord,
  WorldMapCanvas,
  type CameraTarget,
} from "./components/WorldMapCanvas";
import { STORY_EVENT_MAP, STORY_EVENTS } from "./data/events";
import {
  LOCATION_MAP,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  ZONE_CAMERA_PRESETS,
} from "./data/locations";
import {
  detectInitialLocale,
  I18nContext,
  LOCALE_STORAGE_KEY,
  localizeCharacter,
  localizeEpisode,
  localizeEvent,
  localizeLocation,
} from "./i18n";
import { UI_MESSAGES } from "./i18n/ui";
import { createCameraStore } from "./lib/cameraStore";
import {
  computeUnfoldedPinPositions,
  countByCharacter,
  countByEpisode,
  DEFAULT_FILTER_STATE,
  filterEvents,
  getStageEvents,
  hasActiveFilters,
} from "./lib/filter";
import { parseUrlState, serializeUrlState } from "./lib/urlState";
import type {
  FilterState,
  Locale,
  StoryEvent,
  WorldZone,
} from "./types/tamako";

export default function App() {
  const initialUrl = useMemo(
    () =>
      typeof window !== "undefined"
        ? parseUrlState(window.location.search)
        : {
            lang: "zh" as Locale,
            zone: "all" as WorldZone,
            filter: DEFAULT_FILTER_STATE,
            eventId: null,
          },
    []
  );

  const [locale, setLocaleState] = useState<Locale>(() =>
    typeof window !== "undefined"
      ? detectInitialLocale(window.location.search)
      : initialUrl.lang ?? "zh"
  );

  const [activeZone, setActiveZone] = useState<WorldZone>(initialUrl.zone);
  const [filter, setFilter] = useState<FilterState>(initialUrl.filter);
  const [coStarMode, setCoStarMode] = useState<boolean>(
    () =>
      initialUrl.filter.charMatch === "and" ||
      initialUrl.filter.characterIds.length >= 2
  );

  const [expandedStageId, setExpandedStageId] = useState<string | null>(() => {
    if (initialUrl.eventId) {
      return STORY_EVENT_MAP[initialUrl.eventId]?.worldStageId ?? null;
    }
    return null;
  });
  const [selectedEventId, setSelectedEventId] = useState<string | null>(
    initialUrl.eventId
  );
  const [castPopoverOpen, setCastPopoverOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [previewEpisodeId, setPreviewEpisodeId] = useState<string | null>(null);

  const [viewportSize, setViewportSize] = useState({ width: 1280, height: 800 });
  const cameraStore = useMemo(
    () => createCameraStore({ scale: 0.48, x: 40, y: 90 }),
    []
  );

  const camNonceRef = useRef(0);
  const [cameraTarget, setCameraTarget] = useState<CameraTarget | null>(() =>
    initialUrl.zone !== "all"
      ? {
          id: 1,
          box: ZONE_CAMERA_PRESETS[initialUrl.zone],
          maxScale: 1.25,
        }
      : null
  );

  const triggerCamera = useCallback(
    (target: Omit<CameraTarget, "id">) => {
      camNonceRef.current += 1;
      setCameraTarget({ ...target, id: camNonceRef.current });
    },
    []
  );

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // ignore private storage blocks
    }
  }, []);

  const ui = UI_MESSAGES[locale];

  // Keep <html lang> and document title in sync
  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : locale;
    document.title = ui.docTitle;
  }, [locale, ui.docTitle]);

  // Keep URL query state cleanly synchronized
  useEffect(() => {
    const query = serializeUrlState({
      lang: locale,
      zone: activeZone,
      filter,
      eventId: selectedEventId,
    });
    const nextUrl = `${window.location.pathname}${query}${window.location.hash}`;
    window.history.replaceState(null, "", nextUrl);
  }, [locale, activeZone, filter, selectedEventId]);

  const i18nValue = useMemo(
    () => ({
      locale,
      setLocale,
      ui,
      tEp: (ep: Parameters<typeof localizeEpisode>[0]) =>
        localizeEpisode(ep, locale),
      tChar: (ch: Parameters<typeof localizeCharacter>[0]) =>
        localizeCharacter(ch, locale),
      tLoc: (loc: Parameters<typeof localizeLocation>[0]) =>
        localizeLocation(loc, locale),
      tEvent: (ev: Parameters<typeof localizeEvent>[0]) =>
        localizeEvent(ev, locale),
    }),
    [locale, setLocale, ui]
  );

  const filteredEvents = useMemo(
    () => filterEvents(STORY_EVENTS, filter),
    [filter]
  );
  const episodeCounts = useMemo(
    () => countByEpisode(STORY_EVENTS, filter),
    [filter]
  );
  const characterCounts = useMemo(
    () => countByCharacter(STORY_EVENTS, filter),
    [filter]
  );

  const activeFiltersFlag = hasActiveFilters(filter);

  // Frame camera cleanly around a subset of matching events
  const frameEventsOnMap = useCallback(
    (nextEvents: StoryEvent[], nextFilter: FilterState) => {
      if (!hasActiveFilters(nextFilter)) {
        triggerCamera({
          box: ZONE_CAMERA_PRESETS.all,
          maxScale: 0.95,
        });
        return;
      }
      if (nextEvents.length === 0) return;

      const xs: number[] = [];
      const ys: number[] = [];
      const stageSeen = new Set<string>();
      for (const ev of nextEvents) {
        if (stageSeen.has(ev.worldStageId)) continue;
        stageSeen.add(ev.worldStageId);
        const st = LOCATION_MAP[ev.worldStageId];
        if (!st?.worldCoord) continue;
        const pts = computeUnfoldedPinPositions(
          st,
          getStageEvents(nextEvents, st.id)
        );
        for (const p of pts) {
          xs.push(p.x);
          ys.push(p.y);
        }
      }
      if (xs.length === 0) return;

      const minX = Math.max(0, Math.min(...xs) - 240);
      const maxX = Math.min(WORLD_WIDTH, Math.max(...xs) + 240);
      const minY = Math.max(0, Math.min(...ys) - 220);
      const maxY = Math.min(WORLD_HEIGHT, Math.max(...ys) + 220);
      triggerCamera({
        box: {
          x: minX,
          y: minY,
          w: Math.max(540, maxX - minX),
          h: Math.max(420, maxY - minY),
        },
        maxScale: 1.15,
      });
    },
    [triggerCamera]
  );

  // Pan camera so selected scene pin + its anchored Popover stay comfortably framed
  const panToSceneForPopover = useCallback(
    (pinCoord: { x: number; y: number }) => {
      const mobile = viewportSize.width < 640;
      if (mobile) {
        triggerCamera({
          box: { x: pinCoord.x - 190, y: pinCoord.y - 120, w: 380, h: 280 },
          minScale: 0.65,
          maxScale: 1.05,
          biasY: -Math.round(viewportSize.height * 0.19),
        });
      } else {
        const placePopoverOnLeft = pinCoord.x > 1680;
        triggerCamera({
          box: { x: pinCoord.x - 240, y: pinCoord.y - 180, w: 480, h: 360 },
          minScale: 0.85,
          maxScale: 1.18,
          biasX: placePopoverOnLeft ? 165 : -165,
        });
      }
    },
    [triggerCamera, viewportSize.height, viewportSize.width]
  );

  // Zone lens jump
  const handleSelectZone = useCallback(
    (zone: WorldZone) => {
      setActiveZone(zone);
      setCastPopoverOpen(false);
      setSelectedEventId(null);
      setExpandedStageId(null);
      triggerCamera({
        box: ZONE_CAMERA_PRESETS[zone],
        maxScale: zone === "all" ? 0.95 : 1.25,
      });
    },
    [triggerCamera]
  );

  // Episode 1-click switch (Question 8 decision)
  const handleSelectEpisode = useCallback(
    (epId: string | null) => {
      setCastPopoverOpen(false);
      setSelectedEventId(null);
      setExpandedStageId(null);
      setActiveZone("all");

      const nextFilter: FilterState = {
        ...filter,
        work: "all",
        episodeIds: epId ? [epId] : [],
      };
      setFilter(nextFilter);
      const nextEvents = filterEvents(STORY_EVENTS, nextFilter);
      frameEventsOnMap(nextEvents, nextFilter);
    },
    [filter, frameEventsOnMap]
  );

  // Character click handler (1-click instant switch vs 同框 + co-star multi-select)
  const handleSelectCharacter = useCallback(
    (charId: string) => {
      setSelectedEventId(null);
      setExpandedStageId(null);
      setActiveZone("all");

      let nextCharIds: string[];
      if (coStarMode) {
        nextCharIds = filter.characterIds.includes(charId)
          ? filter.characterIds.filter((id) => id !== charId)
          : [...filter.characterIds, charId];
      } else {
        nextCharIds =
          filter.characterIds.length === 1 && filter.characterIds[0] === charId
            ? []
            : [charId];
      }

      const nextFilter: FilterState = {
        ...filter,
        characterIds: nextCharIds,
        charMatch: coStarMode ? "and" : "or",
      };
      setFilter(nextFilter);
      const nextEvents = filterEvents(STORY_EVENTS, nextFilter);
      frameEventsOnMap(nextEvents, nextFilter);
    },
    [coStarMode, filter, frameEventsOnMap]
  );

  const handleClearCharacters = useCallback(() => {
    setSelectedEventId(null);
    const nextFilter: FilterState = {
      ...filter,
      characterIds: [],
      charMatch: coStarMode ? "and" : "or",
    };
    setFilter(nextFilter);
    const nextEvents = filterEvents(STORY_EVENTS, nextFilter);
    frameEventsOnMap(nextEvents, nextFilter);
  }, [coStarMode, filter, frameEventsOnMap]);

  const handleToggleCoStarMode = useCallback(() => {
    setCoStarMode((prev) => {
      const nextCoStar = !prev;
      const nextIds = nextCoStar
        ? filter.characterIds
        : filter.characterIds.slice(0, 1);
      const nextFilter: FilterState = {
        ...filter,
        characterIds: nextIds,
        charMatch: nextCoStar ? "and" : "or",
      };
      setFilter(nextFilter);
      const nextEvents = filterEvents(STORY_EVENTS, nextFilter);
      if (hasActiveFilters(nextFilter)) {
        frameEventsOnMap(nextEvents, nextFilter);
      }
      return nextCoStar;
    });
  }, [filter, frameEventsOnMap]);

  const handleChangeQuery = useCallback(
    (query: string) => {
      setSelectedEventId(null);
      setExpandedStageId(null);
      const nextFilter: FilterState = { ...filter, query };
      setFilter(nextFilter);
      if (query.trim().length > 0) {
        const nextEvents = filterEvents(STORY_EVENTS, nextFilter);
        if (nextEvents.length > 0 && nextEvents.length <= 16) {
          frameEventsOnMap(nextEvents, nextFilter);
        }
      }
    },
    [filter, frameEventsOnMap]
  );

  const handleResetFilters = useCallback(() => {
    setFilter(DEFAULT_FILTER_STATE);
    setCoStarMode(false);
    setExpandedStageId(null);
    setSelectedEventId(null);
    setCastPopoverOpen(false);
    setActiveZone("all");
    triggerCamera({
      box: ZONE_CAMERA_PRESETS.all,
      maxScale: 0.95,
    });
  }, [triggerCamera]);

  const handleSelectTamakoMochizou = useCallback(() => {
    setCastPopoverOpen(false);
    setSelectedEventId(null);
    setExpandedStageId(null);
    setActiveZone("all");
    setCoStarMode(true);

    const nextFilter: FilterState = {
      ...DEFAULT_FILTER_STATE,
      characterIds: ["tamako", "mochizou"],
      charMatch: "and",
    };
    setFilter(nextFilter);
    frameEventsOnMap(filterEvents(STORY_EVENTS, nextFilter), nextFilter);
  }, [frameEventsOnMap]);

  const handleOpenCastDirectory = useCallback(() => {
    setSelectedEventId(null);
    setCastPopoverOpen(true);
  }, []);

  // Global Escape handler: close menu -> cast popover -> scene popover
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menuOpen) {
        setMenuOpen(false);
      } else if (castPopoverOpen) {
        setCastPopoverOpen(false);
      } else if (selectedEventId) {
        setSelectedEventId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, castPopoverOpen, selectedEventId]);

  const handleExpandStage = useCallback(
    (stageId: string | null) => {
      setCastPopoverOpen(false);
      setSelectedEventId(null);
      setExpandedStageId(stageId);
      if (!stageId) return;
      const st = LOCATION_MAP[stageId];
      if (!st?.worldCoord) return;
      triggerCamera({
        box: {
          x: st.worldCoord.x - 240,
          y: st.worldCoord.y - 190,
          w: 480,
          h: 380,
        },
        minScale: 0.95,
        maxScale: 1.25,
      });
    },
    [triggerCamera]
  );

  const handleSelectEvent = useCallback(
    (eventId: string, pinCoord: { x: number; y: number }) => {
      const ev = STORY_EVENT_MAP[eventId];
      if (ev) {
        setExpandedStageId(ev.worldStageId);
      }
      setCastPopoverOpen(false);
      setSelectedEventId(eventId);
      panToSceneForPopover(pinCoord);
    },
    [panToSceneForPopover]
  );

  // Step Prev / Next across matched events in chronological order
  const stepTour = useCallback(
    (direction: -1 | 1) => {
      if (filteredEvents.length === 0) return;
      const curIdx = selectedEventId
        ? filteredEvents.findIndex((e) => e.id === selectedEventId)
        : -1;
      const nextIdx =
        curIdx === -1
          ? direction > 0
            ? 0
            : filteredEvents.length - 1
          : (curIdx + direction + filteredEvents.length) % filteredEvents.length;

      const targetEvent = filteredEvents[nextIdx];
      setExpandedStageId(targetEvent.worldStageId);
      setSelectedEventId(targetEvent.id);
      setCastPopoverOpen(false);

      const coord = resolveEventWorldCoord(
        filteredEvents,
        targetEvent.id,
        cameraStore.get().scale
      );
      if (coord) {
        panToSceneForPopover(coord);
      }
    },
    [filteredEvents, selectedEventId, cameraStore, panToSceneForPopover]
  );

  const selectedEvent = selectedEventId
    ? STORY_EVENT_MAP[selectedEventId] ?? null
    : null;
  const selectedEventWorldCoord = useMemo(
    () =>
      selectedEventId
        ? resolveEventWorldCoord(
            filteredEvents,
            selectedEventId,
            cameraStore.get().scale
          )
        : null,
    [filteredEvents, selectedEventId, cameraStore]
  );
  const activeIdx = selectedEventId
    ? filteredEvents.findIndex((e) => e.id === selectedEventId)
    : -1;

  return (
    <I18nContext.Provider value={i18nValue}>
      <div className="tamako-world-shell">
        <div className="tamako-awning-trim" aria-hidden="true" />
        <main className="tamako-world-stage">
          <WorldMapCanvas
            events={filteredEvents}
            totalEventsCount={STORY_EVENTS.length}
            hasFilters={activeFiltersFlag}
            expandedStageId={expandedStageId}
            selectedEventId={selectedEventId}
            previewEpisodeId={previewEpisodeId}
            cameraTarget={cameraTarget}
            cameraStore={cameraStore}
            onExpandStage={handleExpandStage}
            onSelectEvent={handleSelectEvent}
            onClearSelection={() => {
              setSelectedEventId(null);
              setCastPopoverOpen(false);
              if (expandedStageId) setExpandedStageId(null);
            }}
            onResetFilters={handleResetFilters}
            onViewportMetrics={setViewportSize}
          />

          <div
            className={`tamako-hud-top-stack ${menuOpen ? "is-menu-open" : ""}`}
          >
            <TopHudBar
              activeZone={activeZone}
              query={filter.query}
              hasFilters={activeFiltersFlag}
              matchedCount={filteredEvents.length}
              totalCount={STORY_EVENTS.length}
              menuOpen={menuOpen}
              onSelectZone={handleSelectZone}
              onChangeQuery={handleChangeQuery}
              onResetFilters={handleResetFilters}
              onToggleMenu={() => setMenuOpen((prev) => !prev)}
            />

            <CharacterFilterBar
              selectedIds={filter.characterIds}
              coStarMode={coStarMode}
              charCounts={characterCounts}
              popoverOpen={castPopoverOpen}
              onTogglePopover={setCastPopoverOpen}
              onSelectCharacter={handleSelectCharacter}
              onClearCharacters={handleClearCharacters}
              onToggleCoStarMode={handleToggleCoStarMode}
            />
          </div>

          <EpisodeTimelineBar
            selectedEpisodeId={filter.episodeIds[0] ?? null}
            epCounts={episodeCounts}
            activeSceneIndex={activeIdx}
            totalFilteredScenes={filteredEvents.length}
            onSelectEpisode={handleSelectEpisode}
            onHoverEpisode={setPreviewEpisodeId}
            onPrevScene={() => stepTour(-1)}
            onNextScene={() => stepTour(1)}
          />

          <ScenePopover
            event={selectedEvent}
            anchorWorldCoord={selectedEventWorldCoord}
            cameraStore={cameraStore}
            viewportSize={viewportSize}
            canPrev={filteredEvents.length > 1}
            canNext={filteredEvents.length > 1}
            onPrev={() => stepTour(-1)}
            onNext={() => stepTour(1)}
            onClose={() => setSelectedEventId(null)}
            onFilterByCharacter={(cid) => {
              setCoStarMode(false);
              const nextFilter: FilterState = {
                ...DEFAULT_FILTER_STATE,
                characterIds: [cid],
              };
              setFilter(nextFilter);
              setSelectedEventId(null);
              setExpandedStageId(null);
              frameEventsOnMap(filterEvents(STORY_EVENTS, nextFilter), nextFilter);
            }}
            onFilterByEpisode={(epId) => {
              handleSelectEpisode(epId);
            }}
          />

          <MenuOverlay
            open={menuOpen}
            onClose={() => setMenuOpen(false)}
            onSelectOverview={handleResetFilters}
            onSelectLoveStory={() => handleSelectEpisode("movie")}
            onSelectTamakoMochizou={handleSelectTamakoMochizou}
            onOpenCastDirectory={handleOpenCastDirectory}
          />
        </main>
      </div>
    </I18nContext.Provider>
  );
}
