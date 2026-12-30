import { useEffect, useState } from "react";
import { CHARACTER_MAP, CHARACTERS } from "../data/characters";
import { useI18n } from "../i18n";
import type { CharacterCircle } from "../types/tamako";
import { DeraBirdIcon } from "./Icons";

const CORE_CHARACTER_IDS = [
  "tamako",
  "mochizou",
  "dera",
  "midori",
  "kanna",
  "shiori",
  "anko",
  "choi",
  "mamedai",
  "yaobi",
] as const;

const CIRCLE_ORDER: CharacterCircle[] = [
  "kitashirakawa",
  "school",
  "ooji",
  "southern",
  "arcade",
];

export function CharacterFilterBar({
  selectedIds,
  coStarMode,
  charCounts,
  popoverOpen,
  onTogglePopover,
  onSelectCharacter,
  onClearCharacters,
  onToggleCoStarMode,
}: {
  selectedIds: string[];
  coStarMode: boolean;
  charCounts: Record<string, number>;
  popoverOpen: boolean;
  onTogglePopover: (next: boolean) => void;
  onSelectCharacter: (charId: string) => void;
  onClearCharacters: () => void;
  onToggleCoStarMode: () => void;
}) {
  const { ui, tChar } = useI18n();
  const [hoveredCharId, setHoveredCharId] = useState<string | null>(null);
  const [stripHoveredCharId, setStripHoveredCharId] = useState<string | null>(
    null
  );

  useEffect(() => {
    if (!popoverOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onTogglePopover(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [popoverOpen, onTogglePopover]);

  const coreSet = new Set<string>(CORE_CHARACTER_IDS);
  // Keep any active non-core neighbor visible in the bar so selection never vanishes
  const extraSelected = selectedIds
    .filter((id) => !coreSet.has(id) && Boolean(CHARACTER_MAP[id]));

  const visibleIds = [...CORE_CHARACTER_IDS, ...extraSelected];
  const remainingCount = CHARACTERS.length - CORE_CHARACTER_IDS.length;

  const inspectedChar =
    (hoveredCharId && CHARACTER_MAP[hoveredCharId]) ||
    (selectedIds[0] && CHARACTER_MAP[selectedIds[0]]) ||
    CHARACTER_MAP.dera;
  const inspectedText = tChar(inspectedChar);

  const selectedNames = selectedIds
    .map((id) => CHARACTER_MAP[id])
    .filter(Boolean)
    .map((c) => tChar(c).name);

  const activeWhisperChar =
    (stripHoveredCharId && CHARACTER_MAP[stripHoveredCharId]) ||
    (selectedIds.length === 1 && CHARACTER_MAP[selectedIds[0]]) ||
    null;
  const activeWhisperText = activeWhisperChar
    ? tChar(activeWhisperChar)
    : null;

  return (
    <div className="tamako-char-dock" aria-label={ui.charBarAria}>
      <div className="tamako-char-strip tamako-scrollbox">
        <button
          type="button"
          className="tamako-char-all-btn"
          aria-pressed={selectedIds.length === 0}
          onClick={() => {
            onClearCharacters();
            onTogglePopover(false);
          }}
        >
          {ui.charAllBtn}
        </button>

        {visibleIds.map((cid) => {
          const ch = CHARACTER_MAP[cid];
          if (!ch) return null;
          const chText = tChar(ch);
          const pressed = selectedIds.includes(cid);
          const count = charCounts[cid] ?? 0;
          return (
            <button
              key={cid}
              type="button"
              className={`tamako-avatar-pill${
                pressed ? " is-selected" : ""
              }${count === 0 ? " is-empty" : ""}`}
              aria-pressed={pressed}
              aria-label={`${chText.name} (${ui.charCountUnit(count)})`}
              title={`${chText.name} · ${ui.charCountUnit(count)}`}
              onMouseEnter={() => setStripHoveredCharId(cid)}
              onMouseLeave={() =>
                setStripHoveredCharId((cur) => (cur === cid ? null : cur))
              }
              onFocus={() => setStripHoveredCharId(cid)}
              onBlur={() =>
                setStripHoveredCharId((cur) => (cur === cid ? null : cur))
              }
              onClick={() => {
                onSelectCharacter(cid);
                if (!coStarMode && popoverOpen) onTogglePopover(false);
              }}
            >
              <img
                src={ch.avatarUrl}
                alt=""
                width={32}
                height={32}
                style={{ borderColor: pressed ? "#FFFFFF" : ch.badgeBorder }}
              />
              <span className="tamako-avatar-pill-name">{chText.name}</span>
            </button>
          );
        })}

        <button
          type="button"
          className="tamako-char-more-btn"
          aria-expanded={popoverOpen}
          onClick={(e) => {
            e.stopPropagation();
            onTogglePopover(!popoverOpen);
          }}
        >
          <span className="hide-xs">{ui.charMoreNeighbors(remainingCount)}</span>
          <span className="show-xs">{ui.charMoreShort}</span>
        </button>

        <button
          type="button"
          className="tamako-costar-btn"
          aria-pressed={coStarMode}
          title={ui.charCoStarTitle}
          onClick={onToggleCoStarMode}
        >
          {ui.charCoStarBtn}
        </button>
      </div>

      {/* Contextual Co-star Helper Pill (with Red Paper-Cup String Phone motif!) */}
      {coStarMode ? (
        <div className="tamako-costar-status" role="status">
          <span aria-hidden="true">🧶</span>{" "}
          {ui.charCoStarActiveHint(selectedNames)}
        </div>
      ) : (
        activeWhisperText &&
        !popoverOpen && (
          <div
            className="tamako-dera-whisper"
            role="status"
            aria-live="polite"
          >
            <DeraBirdIcon size={20} />
            <span>
              <strong>{activeWhisperText.name}</strong>
              {" · "}
              {activeWhisperText.deraComment}
            </span>
          </div>
        )
      )}

      {/* Non-modal Floating All-22 Cast Popover (no full-screen backdrop blur!) */}
      {popoverOpen && (
        <div
          className="tamako-cast-popover tamako-scrollbox"
          role="dialog"
          aria-label={ui.charPopoverTitle}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="tamako-cast-popover-head">
            <div className="tamako-cast-dera-line">
              <img
                src="/images/avatars/dera.webp"
                alt=""
                width={26}
                height={26}
              />
              <span>
                <strong>{inspectedText.name}:</strong>{" "}
                {inspectedText.deraComment}
              </span>
            </div>
            <button
              type="button"
              className="tamako-popover-close"
              aria-label={ui.charPopoverCloseAria}
              onClick={() => onTogglePopover(false)}
            >
              ×
            </button>
          </div>

          <div className="tamako-cast-circles">
            {CIRCLE_ORDER.map((circleKey) => {
              const members = CHARACTERS.filter((c) => c.circle === circleKey);
              return (
                <div key={circleKey} className="tamako-cast-group">
                  <p className="tamako-cast-group-label">
                    {ui.circleLabels[circleKey]}
                  </p>
                  <div className="tamako-cast-grid">
                    {members.map((ch) => {
                      const chText = tChar(ch);
                      const count = charCounts[ch.id] ?? 0;
                      const pressed = selectedIds.includes(ch.id);
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          className={`tamako-cast-card${
                            count === 0 ? " is-empty" : ""
                          }`}
                          aria-pressed={pressed}
                          onMouseEnter={() => setHoveredCharId(ch.id)}
                          onFocus={() => setHoveredCharId(ch.id)}
                          onClick={() => {
                            onSelectCharacter(ch.id);
                            if (!coStarMode) onTogglePopover(false);
                          }}
                        >
                          <img
                            src={ch.avatarUrl}
                            alt=""
                            width={32}
                            height={32}
                            style={{ borderColor: ch.badgeBorder }}
                          />
                          <span className="tamako-cast-card-meta">
                            <strong>{chText.name}</strong>
                            <small>{chText.affiliation}</small>
                          </span>
                          <span className="tamako-ep-count">{count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
