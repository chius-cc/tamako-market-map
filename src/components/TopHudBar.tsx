import { useEffect, useRef, useState } from "react";
import { SUPPORTED_LOCALES, useI18n } from "../i18n";
import type { WorldZone } from "../types/tamako";

const ZONE_ORDER: ("all" | "arcade" | "kamogawa" | "school" | "station")[] = [
  "all",
  "arcade",
  "kamogawa",
  "school",
  "station",
];

export function TopHudBar({
  activeZone,
  query,
  hasFilters,
  matchedCount,
  totalCount,
  menuOpen,
  onSelectZone,
  onChangeQuery,
  onResetFilters,
  onToggleMenu,
}: {
  activeZone: WorldZone;
  query: string;
  hasFilters: boolean;
  matchedCount: number;
  totalCount: number;
  menuOpen: boolean;
  onSelectZone: (zone: WorldZone) => void;
  onChangeQuery: (q: string) => void;
  onResetFilters: () => void;
  onToggleMenu: () => void;
}) {
  const { locale, setLocale, ui } = useI18n();
  const [searchOpen, setSearchOpen] = useState(Boolean(query.trim()));
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        !menuOpen &&
        e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        document.activeElement?.tagName !== "INPUT"
      ) {
        e.preventDefault();
        setSearchOpen(true);
        requestAnimationFrame(() => inputRef.current?.focus());
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (query.trim() && !searchOpen) {
      setSearchOpen(true);
    }
  }, [query, searchOpen]);

  return (
    <header className="tamako-top-hud">
      {/* Left Floating Capsule Cluster: Handcrafted Brand + Scene Counter + Zone Quick-Jumps */}
      <div className="tamako-hud-left">
        <div className="tamako-brand-pill">
          <button
            type="button"
            className="tamako-brand-home"
            onClick={onResetFilters}
            title={ui.fitAllAria}
          >
            <span className="tamako-brand-bunny" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="26" height="26">
                <path
                  d="M10.5 11C8.8 5.2 11.8 3 13.6 8.8M21.5 11C23.2 5.2 20.2 3 18.4 8.8"
                  fill="#FFE2E6"
                  stroke="#FF7B82"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <ellipse
                  cx="16"
                  cy="19.5"
                  rx="10.5"
                  ry="8.5"
                  fill="#FFFFFF"
                  stroke="#FF7B82"
                  strokeWidth="2.2"
                />
                <circle cx="12.2" cy="18.8" r="1.4" fill="#993338" />
                <circle cx="19.8" cy="18.8" r="1.4" fill="#993338" />
                <circle cx="9.6" cy="21" r="1.8" fill="#FFB1B5" opacity="0.8" />
                <circle cx="22.4" cy="21" r="1.8" fill="#FFB1B5" opacity="0.8" />
              </svg>
            </span>
            <h1 className="tamako-brand-title">{ui.brandTitle}</h1>
          </button>
          <span className="tamako-count-tag">
            {ui.scenesBadge(matchedCount, totalCount)}
          </span>
          {hasFilters && (
            <button
              type="button"
              className="tamako-reset-mini"
              onClick={onResetFilters}
            >
              {ui.resetAllFilters}
            </button>
          )}
        </div>

        <nav
          className="tamako-zone-pills tamako-scrollbox"
          aria-label={ui.zoneToolbarAria}
        >
          {ZONE_ORDER.map((zone) => (
            <button
              key={zone}
              type="button"
              className="tamako-zone-btn"
              aria-pressed={activeZone === zone}
              onClick={() => onSelectZone(zone)}
            >
              {ui.zones[zone]}
            </button>
          ))}
        </nav>
      </div>

      {/* Right Floating Capsule Cluster: Inline Search + 中/EN/日 Switcher */}
      <div className="tamako-hud-right">
        {searchOpen ? (
          <div className="tamako-inline-search">
            <label htmlFor="tamako-hud-search" className="sr-only">
              {ui.searchPlaceholder}
            </label>
            <input
              ref={inputRef}
              id="tamako-hud-search"
              type="search"
              className="tamako-inline-search-input"
              placeholder={ui.searchPlaceholder}
              value={query}
              onChange={(e) => onChangeQuery(e.target.value)}
            />
            {query ? (
              <button
                type="button"
                className="tamako-inline-search-btn"
                aria-label={ui.searchClearAria}
                onClick={() => onChangeQuery("")}
              >
                ×
              </button>
            ) : (
              <button
                type="button"
                className="tamako-inline-search-btn"
                aria-label={ui.searchCloseAria}
                onClick={() => setSearchOpen(false)}
              >
                ×
              </button>
            )}
          </div>
        ) : (
          <button
            type="button"
            className="tamako-search-trigger"
            aria-label={ui.searchOpenAria}
            onClick={() => {
              setSearchOpen(true);
              requestAnimationFrame(() => inputRef.current?.focus());
            }}
          >
            <span aria-hidden="true">🔍</span>
          </button>
        )}

        <div
          className="tamako-lang-switch"
          role="group"
          aria-label={ui.langSwitchAria}
        >
          {SUPPORTED_LOCALES.map((item) => (
            <button
              key={item.id}
              type="button"
              className="tamako-lang-btn"
              aria-pressed={locale === item.id}
              aria-label={item.aria}
              onClick={() => setLocale(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`tamako-menu-btn ${menuOpen ? "is-open" : ""}`}
          aria-label={menuOpen ? ui.menuCloseAria : ui.menuOpenAria}
          title={menuOpen ? ui.menuCloseAria : ui.menuOpenAria}
          aria-expanded={menuOpen}
          onClick={onToggleMenu}
        >
          <span className="tamako-menu-btn-lines" aria-hidden="true">
            <span className="tamako-menu-btn-line" />
            <span className="tamako-menu-btn-line" />
            <span className="tamako-menu-btn-line" />
          </span>
        </button>
      </div>
    </header>
  );
}
