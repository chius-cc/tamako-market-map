import { useState } from "react";
import {
  pickLocalized,
  RESOURCE_CATEGORIES,
  TAMAKO_EXTERNAL_LINKS,
} from "../data/resources";
import { useI18n } from "../i18n";
import {
  DeraBirdIcon,
  ExternalLinkIcon,
  FloretIcon,
  GitHubMark,
  SceneIcon,
} from "./Icons";

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  onSelectOverview: () => void;
  onSelectLoveStory: () => void;
  onSelectTamakoMochizou: () => void;
  onOpenCastDirectory: () => void;
}

export function MenuOverlay({
  open,
  onClose,
  onSelectOverview,
  onSelectLoveStory,
  onSelectTamakoMochizou,
  onOpenCastDirectory,
}: MenuOverlayProps) {
  const { locale, ui } = useI18n();
  const [activeCatId, setActiveCatId] = useState<string>(
    RESOURCE_CATEGORIES[0].id
  );

  const activeCategory =
    RESOURCE_CATEGORIES.find((cat) => cat.id === activeCatId) ??
    RESOURCE_CATEGORIES[0];

  const tiles = [
    {
      id: "overview",
      tone: "sakura",
      icon: <SceneIcon kind="mochi" size={22} />,
      title: ui.menuTiles.overviewTitle,
      subtitle: ui.menuTiles.overviewSub,
      onClick: onSelectOverview,
    },
    {
      id: "love-story",
      tone: "sky",
      icon: <SceneIcon kind="train" size={22} />,
      title: ui.menuTiles.loveStoryTitle,
      subtitle: ui.menuTiles.loveStorySub,
      onClick: onSelectLoveStory,
    },
    {
      id: "co-star",
      tone: "apricot",
      icon: <SceneIcon kind="cup" size={22} />,
      title: ui.menuTiles.coStarTitle,
      subtitle: ui.menuTiles.coStarSub,
      onClick: onSelectTamakoMochizou,
    },
    {
      id: "cast",
      tone: "mint",
      icon: <SceneIcon kind="bird" size={22} />,
      title: ui.menuTiles.castTitle,
      subtitle: ui.menuTiles.castSub,
      onClick: onOpenCastDirectory,
    },
  ] as const;

  return (
    <div
      className={`tamako-menu-overlay tamako-scrollbox ${open ? "is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={ui.menuDialogAria}
      aria-hidden={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="tamako-menu-inner">
        <div className="tamako-menu-hero">
          <div className="tamako-menu-brand">
            <div className="tamako-menu-brand-row">
              <div className="tamako-menu-wordmark">
                <div className="tamako-menu-wordmark-head">
                  <img
                    src="/images/avatars/tamako.webp"
                    alt=""
                    width={42}
                    height={42}
                    className="tamako-menu-avatar"
                  />
                  <div>
                    <div className="tamako-menu-title">{ui.brandTitle}</div>
                    <div className="tamako-menu-sub">
                      <span>{ui.brandSub}</span>
                    </div>
                  </div>
                </div>
                <div className="tamako-menu-dots" aria-hidden="true">
                  <span className="dot-sakura" />
                  <span className="dot-apricot" />
                  <span className="dot-mint" />
                  <span className="dot-sky" />
                </div>
              </div>
              <div className="tamako-menu-mascot" aria-hidden="true">
                <DeraBirdIcon size={46} />
              </div>
            </div>
            <p className="tamako-menu-tagline">{ui.menuTagline}</p>
          </div>

          <div className="tamako-menu-tiles">
            {tiles.map((tile) => (
              <button
                key={tile.id}
                type="button"
                className={`tamako-menu-tile tone-${tile.tone}`}
                tabIndex={open ? 0 : -1}
                onClick={() => {
                  tile.onClick();
                  onClose();
                }}
              >
                <span className="tamako-menu-tile-icon" aria-hidden="true">
                  {tile.icon}
                </span>
                <span className="tamako-menu-tile-body">
                  <span className="tamako-menu-tile-title">{tile.title}</span>
                  <span className="tamako-menu-tile-sub">{tile.subtitle}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <section
          className="tamako-menu-tabs-card"
          aria-label={ui.menuResourcesTitle}
        >
          <div className="tamako-menu-tabs-head">
            <div className="tamako-menu-tabs-title">
              <FloretIcon size={14} />
              <span>{ui.menuResourcesTitle}</span>
            </div>

            <div
              className="tamako-menu-tabs-list"
              role="tablist"
              aria-label={ui.menuResourcesTitle}
            >
              {RESOURCE_CATEGORIES.map((cat) => {
                const isActive = cat.id === activeCategory.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    tabIndex={open ? 0 : -1}
                    aria-selected={isActive}
                    onClick={() => setActiveCatId(cat.id)}
                    className={`tamako-menu-tab ${isActive ? "is-active" : ""}`}
                    style={
                      isActive
                        ? {
                            backgroundColor: cat.accent,
                            color: cat.accentInk,
                          }
                        : undefined
                    }
                  >
                    {pickLocalized(cat.title, locale)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="tamako-menu-tabs-grid" role="tabpanel">
            {activeCategory.items.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={open ? 0 : -1}
                className="tamako-menu-resource-item"
              >
                <div className="tamako-menu-resource-top">
                  <span className="tamako-menu-resource-title">
                    {pickLocalized(item.title, locale)}
                  </span>
                  <span className="tamako-menu-resource-meta">
                    {item.tag && (
                      <span className="tamako-menu-resource-tag">
                        {item.tag}
                      </span>
                    )}
                    <ExternalLinkIcon size={12} />
                  </span>
                </div>
                <p className="tamako-menu-resource-desc">
                  {pickLocalized(item.description, locale)}
                </p>
              </a>
            ))}
          </div>
        </section>

        <div
          className="tamako-menu-kbd-hint"
          aria-label={ui.menuShortcutsAria}
        >
          {ui.menuShortcuts.map((item) => (
            <span key={item.key} className="tamako-menu-kbd-item">
              <kbd>{item.key}</kbd>
              <span>{item.label}</span>
            </span>
          ))}
        </div>

        <div className="tamako-menu-links">
          <a
            href={TAMAKO_EXTERNAL_LINKS.awesomeRepo}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
            className="tamako-menu-link-pill is-highlight"
          >
            <span>{ui.menuLinks.awesomeRepo} ↗</span>
          </a>
          <a
            href={TAMAKO_EXTERNAL_LINKS.officialTv}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
            className="tamako-menu-link-pill"
          >
            <span>{ui.menuLinks.officialTv} ↗</span>
          </a>
          <a
            href={TAMAKO_EXTERNAL_LINKS.officialMovie}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
            className="tamako-menu-link-pill"
          >
            <span>{ui.menuLinks.officialMovie} ↗</span>
          </a>
          <a
            href={TAMAKO_EXTERNAL_LINKS.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
            className="tamako-menu-link-pill"
          >
            <GitHubMark size={14} />
            <span>{ui.menuLinks.sourceCode} ↗</span>
          </a>
        </div>

        <footer className="tamako-menu-footer">{ui.menuDisclaimer}</footer>
      </div>
    </div>
  );
}
