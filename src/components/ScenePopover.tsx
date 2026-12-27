import { useEffect, useRef, useState } from "react";
import { CHARACTER_MAP } from "../data/characters";
import { EPISODE_MAP } from "../data/episodes";
import { LOCATION_MAP } from "../data/locations";
import { useI18n } from "../i18n";
import type { StoryEvent } from "../types/tamako";
import type { CameraTransform } from "./WorldMapCanvas";
import { FloretIcon, SceneIcon } from "./Icons";

export function ScenePopover({
  event,
  anchorWorldCoord,
  transform,
  viewportSize,
  canPrev,
  canNext,
  onPrev,
  onNext,
  onClose,
  onFilterByCharacter,
  onFilterByEpisode,
}: {
  event: StoryEvent | null;
  anchorWorldCoord: { x: number; y: number } | null;
  transform: CameraTransform;
  viewportSize: { width: number; height: number };
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onFilterByCharacter: (charId: string) => void;
  onFilterByEpisode: (epId: string) => void;
}) {
  const { ui, tEp, tChar, tLoc, tEvent } = useI18n();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setLightboxOpen(false);
  }, [event?.id]);

  useEffect(() => {
    if (!event) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [event, lightboxOpen, onClose]);

  if (!event || !anchorWorldCoord) return null;

  const evText = tEvent(event);
  const ep = EPISODE_MAP[event.episodeId];
  const epText = ep ? tEp(ep) : null;
  const stageLoc = LOCATION_MAP[event.worldStageId];
  const stageText = stageLoc ? tLoc(stageLoc) : null;

  const vw = viewportSize.width;
  const vh = viewportSize.height;
  const isMobile = vw < 640;

  const pinScreenX = transform.x + anchorWorldCoord.x * transform.scale;
  const pinScreenY = transform.y + anchorWorldCoord.y * transform.scale;

  const cardW = isMobile ? vw - 20 : Math.min(358, vw - 28);
  const topSafe = isMobile ? 112 : 114;
  const bottomSafe = isMobile ? 74 : 78;
  const maxCardH = Math.max(240, vh - topSafe - bottomSafe - 12);

  let left: number;
  let top: number;
  let placement: "right" | "left" | "below" | "above" = "right";
  let arrowOffsetPx = 40;

  if (isMobile) {
    left = 10;
    const spaceBelow = vh - bottomSafe - (pinScreenY + 36);
    if (spaceBelow >= 210 || pinScreenY < vh * 0.52) {
      placement = "below";
      top = Math.max(
        topSafe,
        Math.min(pinScreenY + 34, vh - bottomSafe - Math.min(360, maxCardH))
      );
    } else {
      placement = "above";
      top = Math.max(topSafe, pinScreenY - Math.min(340, maxCardH) - 34);
    }
    arrowOffsetPx = Math.max(24, Math.min(cardW - 24, pinScreenX - left));
  } else {
    const gap = 22;
    const placeRight = pinScreenX + gap + cardW <= vw - 14 || pinScreenX < vw / 2;
    if (placeRight) {
      placement = "right";
      left = Math.min(vw - cardW - 14, Math.max(14, pinScreenX + gap));
    } else {
      placement = "left";
      left = Math.max(14, pinScreenX - gap - cardW);
    }
    const desiredEstH = Math.min(640, maxCardH);
    top = Math.max(
      topSafe,
      Math.min(pinScreenY - desiredEstH * 0.48, vh - bottomSafe - desiredEstH)
    );
    arrowOffsetPx = Math.max(28, Math.min(desiredEstH - 28, pinScreenY - top));
  }

  const effectiveMaxH = isMobile
    ? Math.max(210, vh - bottomSafe - top - 4)
    : Math.max(240, vh - bottomSafe - top - 6);

  return (
    <>
      <article
        className={`tamako-scene-popover is-${placement}`}
        style={{
          left: `${Math.round(left)}px`,
          top: `${Math.round(top)}px`,
          width: `${Math.round(cardW)}px`,
          maxHeight: `${Math.round(effectiveMaxH)}px`,
        }}
        role="dialog"
        aria-modal="false"
        aria-label={ui.popoverAria}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pointer arrow pointing straight toward active pin */}
        <span
          className="tamako-popover-arrow"
          style={
            placement === "right" || placement === "left"
              ? { top: `${Math.round(arrowOffsetPx)}px` }
              : { left: `${Math.round(arrowOffsetPx)}px` }
          }
          aria-hidden="true"
        />

        <div className="tamako-popover-scroll tamako-scrollbox">
          {/* Header Meta + Close */}
          <div className="tamako-popover-head">
            <div className="tamako-popover-badges">
              <span className={`tamako-scene-tag tone-${event.tone}`}>
                <SceneIcon kind={event.icon} size={12} />
                <span>{epText ? epText.shortLabel : evText.sceneBadge}</span>
              </span>
              <span className="tamako-season-tag">{evText.seasonTime}</span>
            </div>
            <button
              ref={closeRef}
              type="button"
              className="tamako-popover-close"
              aria-label={ui.popoverCloseAria}
              onClick={onClose}
            >
              ×
            </button>
          </div>

          {/* Clickable 16:9 Anime Still */}
          <button
            type="button"
            className="tamako-photo-mount tamako-popover-still-btn"
            title={ui.popoverZoomStillHint}
            onClick={() => setLightboxOpen(true)}
          >
            <img
              src={event.stillUrl}
              alt={ui.popoverStillAlt(evText.title)}
              loading="eager"
              decoding="async"
            />
          </button>

          {/* Title */}
          <h2 className="tamako-popover-title">
            <FloretIcon size={15} />
            <span>{evText.title}</span>
          </h2>
          {stageText && (
            <p className="tamako-popover-stage">{stageText.name}</p>
          )}

          {/* Quote Box */}
          {(evText.quotePrimary || evText.quoteSecondary) && (
            <div className="tamako-popover-quote">
              {evText.quotePrimary && (
                <p className="tamako-quote-primary">{evText.quotePrimary}</p>
              )}
              {evText.quoteSecondary && (
                <p className="tamako-quote-secondary">
                  {evText.quoteSecondary}
                </p>
              )}
            </div>
          )}

          {/* Summary */}
          <p className="tamako-popover-summary">{evText.summary}</p>

          {/* Cast Avatar Chips (click to filter character!) */}
          <div className="tamako-popover-chars">
            {event.characterIds.map((cid) => {
              const ch = CHARACTER_MAP[cid];
              if (!ch) return null;
              const chName = tChar(ch).name;
              return (
                <button
                  key={cid}
                  type="button"
                  className="tamako-char-chip tamako-char-chip--avatar"
                  style={{
                    backgroundColor: ch.badgeBg,
                    color: ch.badgeInk,
                    borderColor: ch.badgeBorder,
                  }}
                  title={ui.popoverFilterCharTitle(chName)}
                  onClick={() => onFilterByCharacter(cid)}
                >
                  <img src={ch.avatarUrl} alt="" />
                  <span>{chName}</span>
                </button>
              );
            })}
          </div>

          {/* 1-Line Understated Real-World Pilgrimage Footnote */}
          {stageText && (
            <div className="tamako-popover-footnote">
              <span>
                {ui.popoverPilgrimagePrefix}
                {stageText.realWorldRef}
              </span>
              {stageLoc?.kyotoCoord && (
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${stageLoc.kyotoCoord.lat},${stageLoc.kyotoCoord.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ui.popoverGoogleMaps}
                </a>
              )}
            </div>
          )}
        </div>

        {/* Sticky Footer Navigation (always 100% visible outside scroll region) */}
        <div className="tamako-popover-footer">
          {ep && (
            <button
              type="button"
              className="tamako-pill-btn is-custard"
              onClick={() => onFilterByEpisode(ep.id)}
            >
              {ui.popoverFilterEpBtn}
            </button>
          )}
          <div className="tamako-popover-step">
            <button
              type="button"
              className="tamako-step-btn"
              disabled={!canPrev}
              onClick={onPrev}
            >
              {ui.prevScene}
            </button>
            <button
              type="button"
              className="tamako-step-btn is-primary"
              disabled={!canNext}
              onClick={onNext}
            >
              {ui.nextScene}
            </button>
          </div>
        </div>
      </article>

      {/* Lightweight Full-Image Lightbox when user clicks the 16:9 still */}
      {lightboxOpen && (
        <div
          className="tamako-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={ui.popoverStillAlt(evText.title)}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="tamako-lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={event.stillUrl} alt={ui.popoverStillAlt(evText.title)} />
            <button
              type="button"
              className="tamako-lightbox-close"
              aria-label={ui.lightboxCloseAria}
              onClick={() => setLightboxOpen(false)}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
}
