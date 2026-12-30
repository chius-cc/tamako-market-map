import { useState } from "react";
import { EPISODES } from "../data/episodes";
import { useI18n } from "../i18n";

export function EpisodeTimelineBar({
  selectedEpisodeId,
  epCounts,
  activeSceneIndex,
  totalFilteredScenes,
  onSelectEpisode,
  onHoverEpisode,
  onPrevScene,
  onNextScene,
}: {
  selectedEpisodeId: string | null;
  epCounts: Record<string, number>;
  activeSceneIndex: number;
  totalFilteredScenes: number;
  onSelectEpisode: (epId: string | null) => void;
  onHoverEpisode?: (epId: string | null) => void;
  onPrevScene: () => void;
  onNextScene: () => void;
}) {
  const { ui, tEp } = useI18n();
  const [hoveredEpId, setHoveredEpId] = useState<string | null>(null);

  const updateHover = (nextId: string | null) => {
    setHoveredEpId(nextId);
    onHoverEpisode?.(nextId);
  };

  const hoveredEp = hoveredEpId
    ? EPISODES.find((e) => e.id === hoveredEpId) ?? null
    : null;
  const hoveredText = hoveredEp ? tEp(hoveredEp) : null;

  return (
    <div className="tamako-timeline-dock">
      {/* Hover Polaroid Preview Card above timeline */}
      {hoveredEp && hoveredText && (
        <div className="tamako-ep-tooltip" role="tooltip">
          <img src={hoveredEp.stillUrl} alt="" />
          <div className="tamako-ep-tooltip-text">
            <span className="tamako-ep-tooltip-kicker">
              {hoveredText.shortLabel} ·{" "}
              {ui.epTooltipScenes(epCounts[hoveredEp.id] ?? 0)}
            </span>
            <strong>{hoveredText.title}</strong>
            <small>{hoveredText.seasonLabel}</small>
          </div>
        </div>
      )}

      <div className="tamako-timeline-bar">
        <nav
          className="tamako-timeline-pills tamako-scrollbox"
          aria-label={ui.epRibbonAria}
        >
          <button
            type="button"
            className="tamako-ep-pill is-all"
            aria-pressed={selectedEpisodeId === null}
            onClick={() => onSelectEpisode(null)}
          >
            {ui.epAllBtn}
          </button>

          {EPISODES.map((ep) => {
            const pressed = selectedEpisodeId === ep.id;
            const count = epCounts[ep.id] ?? 0;
            const shortTag = ui.epShortTags[ep.id] ?? ep.shortLabel;
            const epText = tEp(ep);
            return (
              <button
                key={ep.id}
                type="button"
                className={`tamako-ep-pill tamako-ep-${ep.kind}${
                  count === 0 ? " is-empty" : ""
                }`}
                aria-pressed={pressed}
                aria-label={`${epText.shortLabel}: ${epText.title} (${ui.epTooltipScenes(count)})`}
                onMouseEnter={() => updateHover(ep.id)}
                onMouseLeave={() => {
                  if (hoveredEpId === ep.id) updateHover(null);
                }}
                onFocus={() => updateHover(ep.id)}
                onBlur={() => {
                  if (hoveredEpId === ep.id) updateHover(null);
                }}
                onClick={() => {
                  onSelectEpisode(pressed ? null : ep.id);
                }}
              >
                {shortTag}
              </button>
            );
          })}
        </nav>

        <div className="tamako-tour-stepper">
          <button
            type="button"
            className="tamako-step-btn"
            disabled={totalFilteredScenes === 0}
            aria-label={ui.prevSceneAria}
            onClick={onPrevScene}
          >
            {ui.prevScene}
          </button>
          <span className="tamako-step-counter">
            {totalFilteredScenes > 0
              ? `${activeSceneIndex >= 0 ? activeSceneIndex + 1 : 1}/${totalFilteredScenes}`
              : "0/0"}
          </span>
          <button
            type="button"
            className="tamako-step-btn is-primary"
            disabled={totalFilteredScenes === 0}
            aria-label={ui.nextSceneAria}
            onClick={onNextScene}
          >
            {ui.nextScene}
          </button>
        </div>
      </div>
    </div>
  );
}
