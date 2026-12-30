import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { CHARACTER_MAP } from "../data/characters";
import { EPISODE_MAP } from "../data/episodes";
import {
  LOCATION_MAP,
  WORLD_HEIGHT,
  WORLD_STAGES,
  WORLD_WIDTH,
} from "../data/locations";
import { useI18n } from "../i18n";
import {
  quantizeSpreadTier,
  type CameraStore,
  type CameraTransform,
} from "../lib/cameraStore";
import { computeUnfoldedPinPositions, getStageEvents } from "../lib/filter";
import type { StoryEvent } from "../types/tamako";
import { SceneIcon } from "./Icons";
import { TamakoSchematicMap } from "./TamakoSchematicMap";

export type { CameraTransform } from "../lib/cameraStore";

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

interface VelocitySample {
  x: number;
  y: number;
  t: number;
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
  previewEpisodeId,
  cameraTarget,
  cameraStore,
  onExpandStage,
  onSelectEvent,
  onClearSelection,
  onResetFilters,
  onViewportMetrics,
}: {
  events: StoryEvent[];
  totalEventsCount: number;
  hasFilters: boolean;
  expandedStageId: string | null;
  selectedEventId: string | null;
  previewEpisodeId?: string | null;
  cameraTarget: CameraTarget | null;
  cameraStore: CameraStore;
  onExpandStage: (stageId: string | null) => void;
  onSelectEvent: (eventId: string, pinWorldCoord: { x: number; y: number }) => void;
  onClearSelection: () => void;
  onResetFilters: () => void;
  onViewportMetrics?: (m: { width: number; height: number }) => void;
}) {
  const { ui, tLoc, tEvent, tEp, tChar } = useI18n();
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const planeRef = useRef<HTMLDivElement | null>(null);
  const pinLayerRef = useRef<HTMLDivElement | null>(null);

  const vpSizeRef = useRef({ width: 1280, height: 800 });
  const transformRef = useRef<CameraTransform>(cameraStore.get());
  const lastDomScaleRef = useRef<number>(-1);
  const pinNodesRef = useRef<
    Map<string, { el: HTMLButtonElement; wx: number; wy: number }>
  >(new Map());

  // Discrete LOD states only — never re-render during pan or continuous zoom
  const [autoUnfoldZoom, setAutoUnfoldZoom] = useState(
    () => cameraStore.get().scale >= 1.24
  );
  const [spreadTier, setSpreadTier] = useState(() =>
    quantizeSpreadTier(cameraStore.get().scale)
  );

  const animRef = useRef<number | null>(null);
  const didInitialFitRef = useRef(false);
  const initialCameraTargetRef = useRef(cameraTarget);

  // Active pointer tracking for 1-finger pan, inertia coasting & 2-finger pinch
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const velocitySamplesRef = useRef<VelocitySample[]>([]);
  const dragRef = useRef<{
    active: boolean;
    moved: boolean;
    wasPinch: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  }>({
    active: false,
    moved: false,
    wasPinch: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  });

  const pinchRef = useRef<{
    startDist: number;
    startScale: number;
    worldMidX: number;
    worldMidY: number;
  }>({
    startDist: 1,
    startScale: 1,
    worldMidX: 0,
    worldMidY: 0,
  });

  const stopAnimation = useCallback(() => {
    if (animRef.current !== null) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
  }, []);

  const getMinScale = useCallback((vw: number, vh: number) => {
    return Math.max(0.24, Math.min(vw / 2650, vh / 1780));
  }, []);

  // Subpixel floating-point clamp (no Math.round pixel-snapping!)
  const clampTransform = useCallback(
    (next: CameraTransform, vw: number, vh: number): CameraTransform => {
      const minScale = getMinScale(vw, vh);
      const scale = Math.min(2.1, Math.max(minScale, next.scale));
      const mapW = WORLD_WIDTH * scale;
      const mapH = WORLD_HEIGHT * scale;
      const margin = 110;
      const minX = Math.min(vw - margin - mapW, (vw - mapW) / 2);
      const maxX = Math.max(margin, (vw - mapW) / 2 + mapW * 0.25);
      const minY = Math.min(vh - margin - mapH, (vh - mapH) / 2);
      const maxY = Math.max(margin, (vh - mapH) / 2 + mapH * 0.25);
      return {
        scale,
        x: Math.max(minX, Math.min(maxX, next.x)),
        y: Math.max(minY, Math.min(maxY, next.y)),
      };
    },
    [getMinScale]
  );

  // Direct 120fps GPU DOM mutation — zero React re-renders during drag/inertia/zoom
  const applyCamera = useCallback(
    (next: CameraTransform, forcePinSync = false) => {
      transformRef.current = next;
      if (planeRef.current) {
        planeRef.current.style.transform = `translate3d(${next.x.toFixed(2)}px, ${next.y.toFixed(2)}px, 0) scale(${next.scale.toFixed(5)})`;
      }
      if (pinLayerRef.current) {
        pinLayerRef.current.style.transform = `translate3d(${next.x.toFixed(2)}px, ${next.y.toFixed(2)}px, 0)`;
      }
      if (
        forcePinSync ||
        Math.abs(next.scale - lastDomScaleRef.current) > 1e-5
      ) {
        lastDomScaleRef.current = next.scale;
        for (const entry of pinNodesRef.current.values()) {
          entry.el.style.transform = `translate3d(${(entry.wx * next.scale).toFixed(2)}px, ${(entry.wy * next.scale).toFixed(2)}px, 0) translate(-50%, -50%)`;
        }
      }
      cameraStore.set(next);
      setAutoUnfoldZoom((prev) =>
        prev ? next.scale > 1.16 : next.scale >= 1.24
      );
      setSpreadTier((prev) => quantizeSpreadTier(next.scale, prev));
    },
    [cameraStore]
  );

  const registerPinNode = useCallback(
    (key: string, wx: number, wy: number, el: HTMLButtonElement | null) => {
      if (!el) {
        pinNodesRef.current.delete(key);
        return;
      }
      pinNodesRef.current.set(key, { el, wx, wy });
      const s = transformRef.current.scale;
      el.style.transform = `translate3d(${(wx * s).toFixed(2)}px, ${(wy * s).toFixed(2)}px, 0) translate(-50%, -50%)`;
    },
    []
  );

  const computeBoxTransform = useCallback(
    (
      box: { x: number; y: number; w: number; h: number },
      vw: number,
      vh: number,
      opts?: {
        minScale?: number;
        maxScale?: number;
        biasX?: number;
        biasY?: number;
      }
    ): CameraTransform => {
      const pad = getSafePadding(vw, vh);
      const availW = Math.max(200, vw - pad.left - pad.right);
      const availH = Math.max(200, vh - pad.top - pad.bottom);

      let targetScale = Math.min(availW / box.w, availH / box.h);
      if (opts?.minScale !== undefined) {
        targetScale = Math.max(targetScale, opts.minScale);
      }
      const hardMax = opts?.maxScale ?? 1.45;
      const hardMin = getMinScale(vw, vh);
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
    [clampTransform, getMinScale]
  );

  const animateTo = useCallback(
    (dest: CameraTransform, duration = 420) => {
      stopAnimation();
      if (prefersReducedMotion()) {
        applyCamera(dest);
        return;
      }
      const start = { ...transformRef.current };
      const startTime = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        // Smooth quintic ease-out for gentle deceleration without abrupt stop
        const eased = 1 - Math.pow(1 - t, 4);
        applyCamera({
          scale: start.scale + (dest.scale - start.scale) * eased,
          x: start.x + (dest.x - start.x) * eased,
          y: start.y + (dest.y - start.y) * eased,
        });
        if (t < 1) {
          animRef.current = requestAnimationFrame(step);
        } else {
          animRef.current = null;
        }
      };
      animRef.current = requestAnimationFrame(step);
    },
    [applyCamera, stopAnimation]
  );

  const startInertia = useCallback(
    (initialVx: number, initialVy: number) => {
      stopAnimation();
      if (prefersReducedMotion()) return;
      let vx = initialVx;
      let vy = initialVy;
      let prevTime = performance.now();

      const step = (now: number) => {
        const dt = Math.min(48, Math.max(1, now - prevTime));
        prevTime = now;

        const cur = transformRef.current;
        const { width: vw, height: vh } = vpSizeRef.current;
        const rawX = cur.x + vx * dt;
        const rawY = cur.y + vy * dt;
        const clamped = clampTransform(
          { scale: cur.scale, x: rawX, y: rawY },
          vw,
          vh
        );

        // Zero velocity on an axis if clamped at the map border
        if (Math.abs(clamped.x - rawX) > 0.5) vx = 0;
        if (Math.abs(clamped.y - rawY) > 0.5) vy = 0;

        applyCamera(clamped);

        const decay = Math.pow(0.925, dt / 16.667);
        vx *= decay;
        vy *= decay;

        if (Math.hypot(vx, vy) > 0.022) {
          animRef.current = requestAnimationFrame(step);
        } else {
          animRef.current = null;
        }
      };

      animRef.current = requestAnimationFrame(step);
    },
    [applyCamera, clampTransform, stopAnimation]
  );

  // Ensure initial DOM transform is synced before paint
  useLayoutEffect(() => {
    applyCamera(transformRef.current, true);
  }, [applyCamera]);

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
      vpSizeRef.current = nextSize;
      onViewportMetrics?.(nextSize);

      if (!didInitialFitRef.current) {
        didInitialFitRef.current = true;
        const initTarget = initialCameraTargetRef.current;
        const isPortraitMobile =
          nextSize.width < 640 && nextSize.height > nextSize.width;
        const defaultBox = isPortraitMobile
          ? { x: 480, y: 55, w: 1860, h: 1490 }
          : { x: 0, y: 0, w: WORLD_WIDTH, h: WORLD_HEIGHT };
        const initialT = initTarget
          ? computeBoxTransform(
              initTarget.box,
              nextSize.width,
              nextSize.height,
              {
                minScale: initTarget.minScale,
                maxScale: initTarget.maxScale,
                biasX: initTarget.biasX,
                biasY: initTarget.biasY,
              }
            )
          : computeBoxTransform(defaultBox, nextSize.width, nextSize.height, {
              maxScale: 0.95,
            });
        applyCamera(initialT, true);
      } else {
        applyCamera(
          clampTransform(transformRef.current, nextSize.width, nextSize.height)
        );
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
  }, [
    applyCamera,
    clampTransform,
    computeBoxTransform,
    onViewportMetrics,
    stopAnimation,
  ]);

  // Execute cameraTarget animation requests from App (zone jumps, episode fit, popover panning)
  useEffect(() => {
    if (!cameraTarget || !didInitialFitRef.current) return;
    const { width: vw, height: vh } = vpSizeRef.current;
    const dest = computeBoxTransform(cameraTarget.box, vw, vh, {
      minScale: cameraTarget.minScale,
      maxScale: cameraTarget.maxScale,
      biasX: cameraTarget.biasX,
      biasY: cameraTarget.biasY,
    });
    animateTo(dest);
  }, [cameraTarget, computeBoxTransform, animateTo]);

  const zoomAt = useCallback(
    (
      factor: number,
      clientX?: number,
      clientY?: number,
      animated = false
    ) => {
      stopAnimation();
      const el = viewportRef.current;
      const rect = el?.getBoundingClientRect();
      const vw = rect?.width ?? vpSizeRef.current.width;
      const vh = rect?.height ?? vpSizeRef.current.height;
      const cx = clientX !== undefined && rect ? clientX - rect.left : vw / 2;
      const cy = clientY !== undefined && rect ? clientY - rect.top : vh / 2;

      const prev = transformRef.current;
      const minScale = getMinScale(vw, vh);
      const nextScale = Math.min(2.1, Math.max(minScale, prev.scale * factor));
      const ratio = nextScale / prev.scale;
      const dest = clampTransform(
        {
          scale: nextScale,
          x: cx - (cx - prev.x) * ratio,
          y: cy - (cy - prev.y) * ratio,
        },
        vw,
        vh
      );
      if (animated) {
        animateTo(dest, 280);
      } else {
        applyCamera(dest);
      }
    },
    [animateTo, applyCamera, clampTransform, getMinScale, stopAnimation]
  );

  // Smooth exponential cursor-anchored wheel & trackpad pinch zoom
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rawDelta =
        e.deltaMode === 1
          ? e.deltaY * 18
          : e.deltaMode === 2
            ? e.deltaY * 120
            : e.deltaY;
      const clampedDelta = Math.max(-220, Math.min(220, rawDelta));
      const sensitivity = e.ctrlKey ? 0.0095 : 0.0018;
      const factor = Math.exp(-clampedDelta * sensitivity);
      zoomAt(factor, e.clientX, e.clientY, false);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  // Decide which stages render as compact Stacks vs Unfolded Scene Pins
  const stagePartition = useMemo(() => {
    const autoUnfoldAll =
      (hasFilters && events.length > 0 && events.length <= 18) ||
      autoUnfoldZoom;

    const stacks: {
      stage: (typeof WORLD_STAGES)[number];
      stageEvents: StoryEvent[];
    }[] = [];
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
          spreadTier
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
  }, [
    events,
    hasFilters,
    expandedStageId,
    selectedEventId,
    autoUnfoldZoom,
    spreadTier,
  ]);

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

  // Stages illuminated when user hovers an episode pill in the bottom filmstrip
  const previewStageIds = useMemo(() => {
    if (!previewEpisodeId) return null;
    const set = new Set<string>();
    for (const ev of events) {
      if (ev.episodeId === previewEpisodeId) {
        set.add(ev.worldStageId);
      }
    }
    return set;
  }, [events, previewEpisodeId]);

  const showEmptyOverlay = events.length === 0 && totalEventsCount > 0;

  const initPinchFromPointers = () => {
    const pts = Array.from(pointersRef.current.values());
    if (pts.length < 2) return;
    const [p1, p2] = pts;
    const rect = viewportRef.current?.getBoundingClientRect();
    const left = rect?.left ?? 0;
    const top = rect?.top ?? 0;
    const midX = (p1.x + p2.x) / 2 - left;
    const midY = (p1.y + p2.y) / 2 - top;
    const cur = transformRef.current;
    pinchRef.current = {
      startDist: Math.max(12, Math.hypot(p2.x - p1.x, p2.y - p1.y)),
      startScale: cur.scale,
      worldMidX: (midX - cur.x) / cur.scale,
      worldMidY: (midY - cur.y) / cur.scale,
    };
  };

  return (
    <div
      ref={viewportRef}
      className="tamako-world-viewport"
      role="region"
      aria-label={ui.mapRegionAria}
      onDoubleClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) return;
        zoomAt(1.5, e.clientX, e.clientY, true);
      }}
      onPointerDown={(e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        if ((e.target as HTMLElement).closest("button")) return;
        stopAnimation();

        pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);

        if (pointersRef.current.size === 1) {
          const now = performance.now();
          velocitySamplesRef.current = [{ x: e.clientX, y: e.clientY, t: now }];
          dragRef.current = {
            active: true,
            moved: false,
            wasPinch: false,
            startX: e.clientX,
            startY: e.clientY,
            originX: transformRef.current.x,
            originY: transformRef.current.y,
          };
          viewportRef.current?.classList.add("is-dragging");
        } else if (pointersRef.current.size === 2) {
          dragRef.current.wasPinch = true;
          dragRef.current.moved = true;
          velocitySamplesRef.current = [];
          initPinchFromPointers();
        }
      }}
      onPointerMove={(e) => {
        if (!pointersRef.current.has(e.pointerId)) return;
        pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

        const { width: vw, height: vh } = vpSizeRef.current;

        if (pointersRef.current.size >= 2) {
          const [p1, p2] = Array.from(pointersRef.current.values());
          const rect = viewportRef.current?.getBoundingClientRect();
          const midX = (p1.x + p2.x) / 2 - (rect?.left ?? 0);
          const midY = (p1.y + p2.y) / 2 - (rect?.top ?? 0);
          const dist = Math.max(12, Math.hypot(p2.x - p1.x, p2.y - p1.y));
          const minScale = getMinScale(vw, vh);
          const nextScale = Math.min(
            2.1,
            Math.max(
              minScale,
              pinchRef.current.startScale * (dist / pinchRef.current.startDist)
            )
          );
          applyCamera(
            clampTransform(
              {
                scale: nextScale,
                x: midX - pinchRef.current.worldMidX * nextScale,
                y: midY - pinchRef.current.worldMidY * nextScale,
              },
              vw,
              vh
            )
          );
          return;
        }

        if (!dragRef.current.active) return;
        const dx = e.clientX - dragRef.current.startX;
        const dy = e.clientY - dragRef.current.startY;
        if (!dragRef.current.moved && Math.hypot(dx, dy) > 4) {
          dragRef.current.moved = true;
        }

        const now = performance.now();
        const samples = velocitySamplesRef.current;
        samples.push({ x: e.clientX, y: e.clientY, t: now });
        while (samples.length > 2 && now - samples[0].t > 95) {
          samples.shift();
        }

        applyCamera(
          clampTransform(
            {
              scale: transformRef.current.scale,
              x: dragRef.current.originX + dx,
              y: dragRef.current.originY + dy,
            },
            vw,
            vh
          )
        );
      }}
      onPointerUp={(e) => {
        if (!pointersRef.current.has(e.pointerId)) return;
        pointersRef.current.delete(e.pointerId);

        // Seamless transition from 2-finger pinch back to 1-finger pan
        if (pointersRef.current.size === 1) {
          const [remaining] = Array.from(pointersRef.current.values());
          dragRef.current.startX = remaining.x;
          dragRef.current.startY = remaining.y;
          dragRef.current.originX = transformRef.current.x;
          dragRef.current.originY = transformRef.current.y;
          velocitySamplesRef.current = [
            { x: remaining.x, y: remaining.y, t: performance.now() },
          ];
          return;
        }

        if (pointersRef.current.size === 0) {
          viewportRef.current?.classList.remove("is-dragging");
          const wasMoved = dragRef.current.moved;
          const wasPinch = dragRef.current.wasPinch;
          dragRef.current.active = false;

          if (!wasMoved && !wasPinch) {
            onClearSelection();
            return;
          }

          if (wasMoved && !wasPinch) {
            const now = performance.now();
            const samples = velocitySamplesRef.current.filter(
              (s) => now - s.t <= 95
            );
            if (samples.length >= 2) {
              const first = samples[0];
              const last = samples[samples.length - 1];
              const dt = last.t - first.t;
              if (dt >= 6) {
                let vx = (last.x - first.x) / dt;
                let vy = (last.y - first.y) / dt;
                const speed = Math.hypot(vx, vy);
                if (speed > 3.4) {
                  vx = (vx / speed) * 3.4;
                  vy = (vy / speed) * 3.4;
                }
                if (speed > 0.08) {
                  startInertia(vx, vy);
                }
              }
            }
          }
          velocitySamplesRef.current = [];
        }
      }}
      onPointerCancel={(e) => {
        pointersRef.current.delete(e.pointerId);
        if (pointersRef.current.size === 0) {
          dragRef.current.active = false;
          velocitySamplesRef.current = [];
          viewportRef.current?.classList.remove("is-dragging");
        }
      }}
    >
      {/* Layer 1: GPU-Transformed 2400x1600 Official-Style Schematic SVG Plane */}
      <div
        ref={planeRef}
        className="tamako-world-plane"
        style={{
          width: `${WORLD_WIDTH}px`,
          height: `${WORLD_HEIGHT}px`,
        }}
      >
        <TamakoSchematicMap width={WORLD_WIDTH} height={WORLD_HEIGHT} />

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

          {/* Soft gold leader lines connecting fanned-out scenes back to their stage */}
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
      </div>

      {/* Layer 2: GPU-Locked 1:1 Crisp Screen-Space Interactive Pin Layer */}
      <div ref={pinLayerRef} className="tamako-pin-layer">
        {/* Official-Style Circular Stamp Pins (collapsed overview state: zero obscured shop labels!) */}
        {stagePartition.stacks.map(({ stage, stageEvents }) => {
          const wx = stage.worldCoord!.x;
          const wy = stage.worldCoord!.y;
          const leadEvent = stageEvents[0];
          const locText = tLoc(stage);
          const hasMulti = stageEvents.length > 1;
          const pinKey = `stack-${stage.id}`;
          const isPreviewMatch = previewStageIds
            ? previewStageIds.has(stage.id)
            : false;
          const isPreviewDim = previewStageIds ? !isPreviewMatch : false;

          const isNorthEdge = wy < 360;

          return (
            <button
              key={pinKey}
              ref={(el) => registerPinNode(pinKey, wx, wy, el)}
              type="button"
              className={`tamako-pin-stack tamako-tone-${stage.tone}${
                hasMulti ? " is-multi" : ""
              }${isNorthEdge ? " is-peek-below" : ""}${
                isPreviewMatch ? " is-ep-highlight" : ""
              }${isPreviewDim ? " is-ep-dim" : ""}`}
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
              <span className="tamako-pin-inner">
                <span className="tamako-stamp-medal">
                  <span className="tamako-stamp-ring">
                    <SceneIcon kind={leadEvent.icon} size={18} />
                  </span>
                  <span className="tamako-pin-count">{stageEvents.length}</span>
                </span>
              </span>

              {/* Washi Photo Peek Card on Hover / Keyboard Focus */}
              <span className="tamako-stamp-peek" aria-hidden="true">
                <span className="tamako-stamp-peek-photo">
                  <img
                    src={stage.imageUrl || leadEvent.stillUrl}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <strong className="tamako-stamp-peek-title">
                  {locText.name}
                </strong>
                <small className="tamako-stamp-peek-sub">
                  {ui.epTooltipScenes(stageEvents.length)}
                </small>
              </span>
            </button>
          );
        })}

        {/* Unfolded Polaroid Scene Pins */}
        {stagePartition.unfoldedOrdered.map((item) => {
          const { event, stepNum, x, y } = item;
          const isSelected = event.id === selectedEventId;
          const evText = tEvent(event);
          const ep = EPISODE_MAP[event.episodeId];
          const epTag =
            ui.epShortTags[event.episodeId] ?? (ep ? tEp(ep).shortLabel : "");
          const pinKey = `scene-${event.id}`;
          const isPreviewMatch = previewEpisodeId
            ? event.episodeId === previewEpisodeId
            : false;
          const isPreviewDim = previewEpisodeId ? !isPreviewMatch : false;

          return (
            <button
              key={pinKey}
              ref={(el) => registerPinNode(pinKey, x, y, el)}
              type="button"
              className={`tamako-pin-scene tamako-tone-${event.tone}${
                isSelected ? " is-selected" : ""
              }${isPreviewMatch ? " is-ep-highlight" : ""}${
                isPreviewDim ? " is-ep-dim" : ""
              }`}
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
              <span className="tamako-pin-inner">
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
              </span>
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
          onClick={() => zoomAt(1.26, undefined, undefined, true)}
        >
          ＋
        </button>
        <button
          type="button"
          className="tamako-zoom-btn"
          aria-label={ui.zoomOutAria}
          onClick={() => zoomAt(0.79, undefined, undefined, true)}
        >
          －
        </button>
        <button
          type="button"
          className="tamako-zoom-fit"
          aria-label={ui.fitAllAria}
          onClick={() => {
            onExpandStage(null);
            const { width: vw, height: vh } = vpSizeRef.current;
            animateTo(
              computeBoxTransform(
                { x: 0, y: 0, w: WORLD_WIDTH, h: WORLD_HEIGHT },
                vw,
                vh,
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

      {/* Attribution Micro Pill */}
      <span className="tamako-credit-pill">
        ©京都アニメーション／うさぎ山商店街
      </span>
    </div>
  );
}

/**
 * Resolves the active unfolded (x, y) world coordinate for a given eventId
 * using the exact quantized spread tier as WorldMapCanvas.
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
  const positions = computeUnfoldedPinPositions(
    stage,
    stageEvents,
    quantizeSpreadTier(viewScale)
  );
  const hit = positions.find((p) => p.event.id === eventId);
  return hit ? { x: hit.x, y: hit.y } : stage.worldCoord;
}
