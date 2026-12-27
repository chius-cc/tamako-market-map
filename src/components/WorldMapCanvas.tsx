import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CHARACTER_MAP } from "../data/characters";
import { EPISODE_MAP } from "../data/episodes";
import {
  LOCATION_MAP,
  WORLD_HEIGHT,
  WORLD_STAGES,
  WORLD_WIDTH,
} from "../data/locations";
import { useI18n } from "../i18n";
import { computeUnfoldedPinPositions, getStageEvents } from "../lib/filter";
import type { StoryEvent, WorldZone } from "../types/tamako";
import { SceneIcon } from "./Icons";

export interface CameraTransform {
  scale: number;
  x: number;
  y: number;
}

export interface CameraTarget {
  /** Key/nonce bumped whenever caller wants a camera animation */
  id: number;
  box: { x: number; y: number; w: number; h: number };
  minScale?: number;
  maxScale?: number;
  /** Extra pixel offset on target screen center (e.g. making room for Popover on right) */
  biasX?: number;
  biasY?: number;
}

interface UnfoldedItem {
  event: StoryEvent;
  stepNum: number;
  x: number;
  y: number;
  anchorX: number;
  anchorY: number;
}

function getSafePadding(vw: number, vh: number) {
  const mobile = vw < 640;
  return {
    top: mobile ? 106 : 114,
    bottom: mobile ? 72 : 82,
    left: mobile ? 14 : 26,
    right: mobile ? 14 : 26,
    width: vw,
    height: vh,
  };
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
  );
}

export function WorldMapCanvas({
  events,
  totalEventsCount,
  hasFilters,
  expandedStageId,
  selectedEventId,
  cameraTarget,
  onExpandStage,
  onSelectEvent,
  onClearSelection,
  onResetFilters,
  onViewportMetrics,
  onTransformChange,
}: {
  events: StoryEvent[];
  totalEventsCount: number;
  hasFilters: boolean;
  expandedStageId: string | null;
  selectedEventId: string | null;
  cameraTarget: CameraTarget | null;
  onExpandStage: (stageId: string | null) => void;
  onSelectEvent: (eventId: string, pinWorldCoord: { x: number; y: number }) => void;
  onClearSelection: () => void;
  onResetFilters: () => void;
  onViewportMetrics?: (m: { width: number; height: number }) => void;
  onTransformChange?: (t: CameraTransform) => void;
}) {
  const { ui, tLoc, tEvent, tEp, tChar } = useI18n();
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [vpSize, setVpSize] = useState({ width: 1280, height: 800 });
  const [transform, setTransform] = useState<CameraTransform>({
    scale: 0.48,
    x: 40,
    y: 90,
  });

  const transformRef = useRef(transform);
  transformRef.current = transform;

  const animRef = useRef<number | null>(null);
  const didInitialFitRef = useRef(false);
  const dragRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  }>({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  });

  // Notify parent when transform or viewport size changes so anchored ScenePopover stays exact
  useEffect(() => {
    onTransformChange?.(transform);
  }, [transform, onTransformChange]);

  const stopAnimation = useCallback(() => {
    if (animRef.current !== null) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
  }, []);

  const clampTransform = useCallback(
    (next: CameraTransform, vw: number, vh: number): CameraTransform => {
      const minScale = Math.max(0.24, Math.min(vw / 2650, vh / 1780));
      const scale = Math.min(1.85, Math.max(minScale, next.scale));
      const mapW = WORLD_WIDTH * scale;
      const mapH = WORLD_HEIGHT * scale;
      const margin = 110;
      const minX = Math.min(vw - margin - mapW, (vw - mapW) / 2);
      const maxX = Math.max(margin, (vw - mapW) / 2 + mapW * 0.25);
      const minY = Math.min(vh - margin - mapH, (vh - mapH) / 2);
      const maxY = Math.max(margin, (vh - mapH) / 2 + mapH * 0.25);
      return {
        scale,
        x: Math.round(Math.max(minX, Math.min(maxX, next.x))),
        y: Math.round(Math.max(minY, Math.min(maxY, next.y))),
      };
    },
    []
  );

  const computeBoxTransform = useCallback(
    (
      box: { x: number; y: number; w: number; h: number },
      vw: number,
      vh: number,
      opts?: { minScale?: number; maxScale?: number; biasX?: number; biasY?: number }
    ): CameraTransform => {
      const pad = getSafePadding(vw, vh);
      const availW = Math.max(200, vw - pad.left - pad.right);
      const availH = Math.max(200, vh - pad.top - pad.bottom);

      let targetScale = Math.min(availW / box.w, availH / box.h);
      if (opts?.minScale !== undefined) {
        targetScale = Math.max(targetScale, opts.minScale);
      }
      const hardMax = opts?.maxScale ?? 1.45;
      const hardMin = Math.max(0.24, Math.min(vw / 2650, vh / 1780));
      targetScale = Math.min(hardMax, Math.max(hardMin, targetScale));

      const cx = box.x + box.w / 2;
      const cy = box.y + box.h / 2;
      const screenCx = pad.left + availW / 2 + (opts?.biasX ?? 0);
      const screenCy = pad.top + availH / 2 + (opts?.biasY ?? 0);

      return clampTransform(
        {
          scale: targetScale,
          x: screenCx - cx * targetScale,
          y: screenCy - cy * targetScale,
        },
        vw,
        vh
      );
    },
    [clampTransform]
  );

  const animateTo = useCallback(
    (dest: CameraTransform) => {
      stopAnimation();
      if (prefersReducedMotion()) {
        setTransform(dest);
        return;
      }
      const start = transformRef.current;
      const startTime = performance.now();
      const duration = 420;
      const step = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setTransform({
          scale: start.scale + (dest.scale - start.scale) * eased,
          x: Math.round(start.x + (dest.x - start.x) * eased),
          y: Math.round(start.y + (dest.y - start.y) * eased),
        });
        if (t < 1) {
          animRef.current = requestAnimationFrame(step);
        } else {
          animRef.current = null;
        }
      };
      animRef.current = requestAnimationFrame(step);
    },
    [stopAnimation]
  );

  // Measure viewport & perform initial world fit once
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nextSize = {
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      };
      setVpSize(nextSize);
      onViewportMetrics?.(nextSize);

      if (!didInitialFitRef.current) {
        didInitialFitRef.current = true;
        const initialT = computeBoxTransform(
          { x: 0, y: 0, w: WORLD_WIDTH, h: WORLD_HEIGHT },
          nextSize.width,
          nextSize.height,
          { maxScale: 0.95 }
        );
        setTransform(initialT);
      }
    };

    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(el);
    return () => {
      ro.disconnect();
      stopAnimation();
    };
  }, [computeBoxTransform, onViewportMetrics, stopAnimation]);

  // Execute cameraTarget animation requests from App (zone jumps, episode fit, popover panning)
  useEffect(() => {
    if (!cameraTarget || !didInitialFitRef.current) return;
    const dest = computeBoxTransform(
      cameraTarget.box,
      vpSize.width,
      vpSize.height,
      {
        minScale: cameraTarget.minScale,
        maxScale: cameraTarget.maxScale,
        biasX: cameraTarget.biasX,
        biasY: cameraTarget.biasY,
      }
    );
    animateTo(dest);
  }, [cameraTarget, vpSize.width, vpSize.height, computeBoxTransform, animateTo]);

  const zoomAt = useCallback(
    (factor: number, clientX?: number, clientY?: number) => {
      stopAnimation();
      const el = viewportRef.current;
      const rect = el?.getBoundingClientRect();
      const vw = rect?.width ?? vpSize.width;
      const vh = rect?.height ?? vpSize.height;
      const cx = clientX !== undefined && rect ? clientX - rect.left : vw / 2;
      const cy = clientY !== undefined && rect ? clientY - rect.top : vh / 2;

      setTransform((prev) => {
        const minScale = Math.max(0.24, Math.min(vw / 2650, vh / 1780));
        const nextScale = Math.min(1.85, Math.max(minScale, prev.scale * factor));
        const ratio = nextScale / prev.scale;
        return clampTransform(
          {
            scale: nextScale,
            x: cx - (cx - prev.x) * ratio,
            y: cy - (cy - prev.y) * ratio,
          },
          vw,
          vh
        );
      });
    },
    [clampTransform, stopAnimation, vpSize.height, vpSize.width]
  );

  // Non-passive cursor-centered wheel zoom
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.11 : 0.9;
      zoomAt(factor, e.clientX, e.clientY);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  // Decide which stages render as compact Stacks vs Unfolded Scene Pins
  const stagePartition = useMemo(() => {
    const autoUnfoldAll =
      (hasFilters && events.length > 0 && events.length <= 18) ||
      transform.scale >= 1.24;

    const stacks: { stage: (typeof WORLD_STAGES)[number]; stageEvents: StoryEvent[] }[] = [];
    const unfoldedByEvent = new Map<string, UnfoldedItem>();

    // Index matched chronological steps (1..N)
    const stepOrder = new Map<string, number>();
    events.forEach((ev, idx) => stepOrder.set(ev.id, idx + 1));

    for (const stage of WORLD_STAGES) {
      const stageEvents = getStageEvents(events, stage.id);
      if (stageEvents.length === 0) continue;

      const selectedInStage = Boolean(
        selectedEventId && stageEvents.some((e) => e.id === selectedEventId)
      );
      const shouldUnfold =
        autoUnfoldAll ||
        expandedStageId === stage.id ||
        selectedInStage ||
        (hasFilters && stageEvents.length === 1);

      if (shouldUnfold) {
        const positions = computeUnfoldedPinPositions(
          stage,
          stageEvents,
          transform.scale
        );
        for (const p of positions) {
          unfoldedByEvent.set(p.event.id, {
            event: p.event,
            stepNum: stepOrder.get(p.event.id) ?? 1,
            x: p.x,
            y: p.y,
            anchorX: p.anchorX,
            anchorY: p.anchorY,
          });
        }
      } else {
        stacks.push({ stage, stageEvents });
      }
    }

    // Chronological array for SVG stitch path drawing
    const unfoldedOrdered: UnfoldedItem[] = [];
    for (const ev of events) {
      const item = unfoldedByEvent.get(ev.id);
      if (item) unfoldedOrdered.push(item);
    }

    return { stacks, unfoldedOrdered };
  }, [events, hasFilters, expandedStageId, selectedEventId, transform.scale]);

  // Draw chronological stitch route ① → ② → ③ when focused on <= 12 scenes
  const showStitchPath =
    hasFilters &&
    stagePartition.unfoldedOrdered.length >= 2 &&
    stagePartition.unfoldedOrdered.length <= 12;

  const stitchSegments = useMemo(() => {
    if (!showStitchPath) return [];
    const pts = stagePartition.unfoldedOrdered;
    const segs: { id: string; d: string; mx: number; my: number }[] = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 4) continue;
      // Gentle perpendicular arch curve
      const nx = -dy / dist;
      const ny = dx / dist;
      const arch = Math.min(95, Math.max(24, dist * 0.16));
      const cx = (a.x + b.x) / 2 + nx * arch;
      const cy = (a.y + b.y) / 2 + ny * arch;
      const mx = 0.25 * a.x + 0.5 * cx + 0.25 * b.x;
      const my = 0.25 * a.y + 0.5 * cy + 0.25 * b.y;
      segs.push({
        id: `${a.event.id}->${b.event.id}`,
        d: `M ${a.x} ${a.y} Q ${Math.round(cx)} ${Math.round(cy)} ${b.x} ${b.y}`,
        mx: Math.round(mx),
        my: Math.round(my),
      });
    }
    return segs;
  }, [showStitchPath, stagePartition.unfoldedOrdered]);

  // Subtle overview zone labels placed strictly in clean washi margins
  const ZONE_LABEL_COORDS: { zone: Exclude<WorldZone, "all">; x: number; y: number }[] = [
    { zone: "arcade", x: 1120, y: 120 },
    { zone: "kamogawa", x: 1930, y: 120 },
    { zone: "school", x: 2070, y: 1525 },
    { zone: "station", x: 360, y: 1525 },
  ];

  // Quiet overview reference labels shown cleanly on non-postcards/stations if stack not obscuring
  const showEmptyOverlay = events.length === 0 && totalEventsCount > 0;

  return (
    <div
      ref={viewportRef}
      className="tamako-world-viewport"
      role="region"
      aria-label={ui.mapRegionAria}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest("button")) return;
        stopAnimation();
        dragRef.current = {
          active: true,
          moved: false,
          startX: e.clientX,
          startY: e.clientY,
          originX: transformRef.current.x,
          originY: transformRef.current.y,
        };
        (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.active) return;
        const dx = e.clientX - dragRef.current.startX;
        const dy = e.clientY - dragRef.current.startY;
        if (Math.hypot(dx, dy) > 4) {
          dragRef.current.moved = true;
        }
        setTransform(
          clampTransform(
            {
              scale: transformRef.current.scale,
              x: dragRef.current.originX + dx,
              y: dragRef.current.originY + dy,
            },
            vpSize.width,
            vpSize.height
          )
        );
      }}
      onPointerUp={() => {
        const wasMoved = dragRef.current.moved;
        dragRef.current.active = false;
        if (!wasMoved) {
          onClearSelection();
        }
      }}
      onPointerCancel={() => {
        dragRef.current.active = false;
      }}
    >
      {/* Layer 1: Transformed 2400x1600 2.5D Illustrated Artwork + Crisp Vector Stitch Paths */}
      <div
        className="tamako-world-plane"
        style={{
          width: `${WORLD_WIDTH}px`,
          height: `${WORLD_HEIGHT}px`,
          transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
        }}
      >
        <img
          className="tamako-world-art"
          src="/images/map/tamako-world-25d.webp"
          alt=""
          width={WORLD_WIDTH}
          height={WORLD_HEIGHT}
          draggable={false}
        />

        <svg
          className="tamako-world-svg"
          viewBox={`0 0 ${WORLD_WIDTH} ${WORLD_HEIGHT}`}
          width={WORLD_WIDTH}
          height={WORLD_HEIGHT}
          aria-hidden="true"
        >
          <defs>
            <marker
              id="tamako-route-arrow"
              viewBox="0 0 12 12"
              refX="9"
              refY="6"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 1 2 L 10 6 L 1 10 z" fill="#BF3B5E" />
            </marker>
          </defs>

          {/* Subtle Paper-Cup Red String between Tamaya 2F & Oojiya 2F */}
          <path
            d="M 1405 685 Q 1345 865 1410 995"
            fill="none"
            stroke="#BF3B5E"
            strokeOpacity="0.6"
            strokeWidth="3.2"
            strokeDasharray="6 5"
            strokeLinecap="round"
          />

          {/* Soft gold leader lines connecting fanned-out scenes back to their painted shop/bridge */}
          {stagePartition.unfoldedOrdered.map((item) => {
            const dist = Math.hypot(
              item.x - item.anchorX,
              item.y - item.anchorY
            );
            if (dist < 6) return null;
            return (
              <g key={`leader-${item.event.id}`}>
                <circle
                  cx={item.anchorX}
                  cy={item.anchorY}
                  r="7"
                  fill="#FFFDF6"
                  stroke="#DE9132"
                  strokeWidth="2.5"
                />
                <line
                  x1={item.anchorX}
                  y1={item.anchorY}
                  x2={item.x}
                  y2={item.y}
                  stroke="#DE9132"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                  strokeOpacity="0.82"
                />
              </g>
            );
          })}

          {/* Chronological Stitch Path ① → ② → ③ */}
          {stitchSegments.map((seg) => (
            <g key={seg.id}>
              <path
                d={seg.d}
                fill="none"
                stroke="#FFFDF6"
                strokeWidth="9"
                strokeOpacity="0.86"
                strokeLinecap="round"
              />
              <path
                d={seg.d}
                fill="none"
                stroke="#BF3B5E"
                strokeWidth="4.2"
                strokeDasharray="11 7"
                strokeLinecap="round"
                markerMid="url(#tamako-route-arrow)"
                className="tamako-stitch-path"
              />
              <circle
                cx={seg.mx}
                cy={seg.my}
                r="5.5"
                fill="#FFFFFF"
                stroke="#BF3B5E"
                strokeWidth="2.2"
              />
            </g>
          ))}
        </svg>

        {/* Subtle Illustrated Region Ribbons on Washi Margins */}
        {ZONE_LABEL_COORDS.map(({ zone, x, y }) => (
          <div
            key={zone}
            className="tamako-world-caption"
            style={{ left: `${x}px`, top: `${y}px` }}
            aria-hidden="true"
          >
            {ui.zoneCaptions[zone]}
          </div>
        ))}
      </div>

      {/* Layer 2: Crisp 1:1 Screen-Space Interactive Pin Layer */}
      <div className="tamako-pin-layer">
        {/* Stage Polaroid Stacks (collapsed overview state) */}
        {stagePartition.stacks.map(({ stage, stageEvents }) => {
          const sx = transform.x + stage.worldCoord!.x * transform.scale;
          const sy = transform.y + stage.worldCoord!.y * transform.scale;
          const leadEvent = stageEvents[0];
          const locText = tLoc(stage);
          const shortName = locText.name
            .replace(/（.*?）|\(.*?\)/g, "")
            .replace(/^[「『]|[」』]$/g, "")
            .trim();
          const hasMulti = stageEvents.length > 1;
          return (
            <button
              key={`stack-${stage.id}`}
              type="button"
              className={`tamako-pin-stack tamako-tone-${stage.tone}${
                hasMulti ? " is-multi" : ""
              }`}
              style={{ left: `${sx}px`, top: `${sy}px` }}
              aria-label={ui.stackPinAria(locText.name, stageEvents.length)}
              onClick={(e) => {
                e.stopPropagation();
                if (hasMulti) {
                  onExpandStage(stage.id);
                } else {
                  onSelectEvent(leadEvent.id, stage.worldCoord!);
                }
              }}
            >
              <span className="tamako-pin-stack-frame">
                <img
                  src={leadEvent.stillUrl}
                  alt=""
                  loading="eager"
                  decoding="async"
                />
                {hasMulti && (
                  <span className="tamako-pin-count">×{stageEvents.length}</span>
                )}
              </span>
              <span className="tamako-pin-nameplate">{shortName}</span>
            </button>
          );
        })}

        {/* Unfolded Polaroid Scene Pins */}
        {stagePartition.unfoldedOrdered.map((item) => {
          const { event, stepNum, x, y } = item;
          const sx = transform.x + x * transform.scale;
          const sy = transform.y + y * transform.scale;
          const isSelected = event.id === selectedEventId;
          const evText = tEvent(event);
          const ep = EPISODE_MAP[event.episodeId];
          const epTag = ui.epShortTags[event.episodeId] ?? (ep ? tEp(ep).shortLabel : "");

          return (
            <button
              key={`scene-${event.id}`}
              type="button"
              className={`tamako-pin-scene tamako-tone-${event.tone}${
                isSelected ? " is-selected" : ""
              }`}
              style={{ left: `${sx}px`, top: `${sy}px` }}
              aria-pressed={isSelected}
              aria-label={ui.scenePinAria(
                ep ? tEp(ep).shortLabel : epTag,
                evText.title
              )}
              onClick={(e) => {
                e.stopPropagation();
                onSelectEvent(event.id, { x, y });
              }}
            >
              <span className="tamako-pin-polaroid">
                <img
                  src={event.stillUrl}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span className="tamako-pin-badge">
                  <SceneIcon kind={event.icon} size={11} />
                  <span>{showStitchPath ? `#${stepNum}` : epTag}</span>
                </span>
                <span className="tamako-pin-avatars" aria-hidden="true">
                  {event.characterIds.slice(0, 3).map((cid) => {
                    const ch = CHARACTER_MAP[cid];
                    if (!ch) return null;
                    return (
                      <img
                        key={cid}
                        src={ch.avatarUrl}
                        alt=""
                        title={tChar(ch).name}
                      />
                    );
                  })}
                </span>
              </span>
              <span className="tamako-pin-scene-caption">{evText.title}</span>
            </button>
          );
        })}
      </div>

      {/* Bottom-Right Floating Zoom & Fit Controls */}
      <div
        className="tamako-zoom-dock"
        role="group"
        aria-label={ui.zoomGroupAria}
      >
        <button
          type="button"
          className="tamako-zoom-btn"
          aria-label={ui.zoomInAria}
          onClick={() => zoomAt(1.22)}
        >
          ＋
        </button>
        <button
          type="button"
          className="tamako-zoom-btn"
          aria-label={ui.zoomOutAria}
          onClick={() => zoomAt(0.82)}
        >
          －
        </button>
        <button
          type="button"
          className="tamako-zoom-fit"
          aria-label={ui.fitAllAria}
          onClick={() => {
            onExpandStage(null);
            animateTo(
              computeBoxTransform(
                { x: 0, y: 0, w: WORLD_WIDTH, h: WORLD_HEIGHT },
                vpSize.width,
                vpSize.height,
                { maxScale: 0.95 }
              )
            );
          }}
        >
          {ui.fitAllLabel}
        </button>
      </div>

      {/* Empty filter gentle notice pill */}
      {showEmptyOverlay && (
        <div className="tamako-empty-banner" role="status">
          <span>{ui.mapEmptyTitle}</span>
          <button
            type="button"
            className="tamako-pill-btn is-primary"
            onClick={onResetFilters}
          >
            {ui.mapEmptyReset}
          </button>
        </div>
      )}

      {/* Attribution Micro Pill (non-obstructive bottom-right corner) */}
      <span className="tamako-credit-pill">
        ©京都アニメーション／うさぎ山商店街
      </span>
    </div>
  );
}

/**
 * Resolves the active unfolded (x, y) world coordinate for a given eventId
 * given the currently filtered event list so parent camera & popover agree identically.
 */
export function resolveEventWorldCoord(
  filteredEvents: StoryEvent[],
  eventId: string,
  viewScale = 1
): { x: number; y: number } | null {
  const ev = filteredEvents.find((e) => e.id === eventId);
  if (!ev) return null;
  const stage = LOCATION_MAP[ev.worldStageId];
  if (!stage?.worldCoord) return null;
  const stageEvents = getStageEvents(filteredEvents, stage.id);
  const positions = computeUnfoldedPinPositions(stage, stageEvents, viewScale);
  const hit = positions.find((p) => p.event.id === eventId);
  return hit ? { x: hit.x, y: hit.y } : stage.worldCoord;
}
