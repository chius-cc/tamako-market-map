export type Locale = "zh" | "en" | "ja";

export type WorkKind = "tv" | "movie" | "short";

export type WorldZone =
  | "all"
  | "arcade"
  | "kamogawa"
  | "school"
  | "station"
  | "postcards";

export type WagashiTone =
  | "sakura"
  | "apricot"
  | "mint"
  | "sky"
  | "leaf"
  | "navy";

export interface Episode {
  id: string;
  kind: WorkKind;
  sortOrder: number;
  shortLabel: string;
  titleZh: string;
  titleJa: string;
  seasonLabel: string;
  releaseInfo: string;
  stillUrl: string;
  staff: {
    script: string;
    storyboard: string;
    director: string;
    animationDirector: string;
  };
  officialOutlineJa: string;
  summaryZh: string;
  tone: WagashiTone;
  officialUrl: string;
}

export type CharacterCircle =
  | "kitashirakawa"
  | "school"
  | "ooji"
  | "southern"
  | "arcade";

export interface Character {
  id: string;
  nameZh: string;
  nameJa: string;
  cv: string;
  circle: CharacterCircle;
  circleLabel: string;
  affiliation: string;
  avatarUrl: string;
  tone: WagashiTone;
  badgeBg: string;
  badgeInk: string;
  badgeBorder: string;
  bioZh: string;
  deraComment: string;
}

export type LocationArea =
  | "arcade"
  | "demachi"
  | "kamogawa"
  | "fujinomori"
  | "central"
  | "postcards";

export type LocationKind =
  | "home"
  | "shop"
  | "landmark"
  | "bath"
  | "school"
  | "station"
  | "shrine"
  | "postcard";

export interface Location {
  id: string;
  nameZh: string;
  nameJa: string;
  subtitle: string;
  area: LocationArea;
  areaLabel: string;
  kind: LocationKind;
  tone: WagashiTone;
  imageUrl: string;
  ownerCharacterIds?: string[];
  /** Unified 2.5D illustrated world map zone */
  worldZone?: Exclude<WorldZone, "all">;
  /** Calibrated pixel anchor inside 2400x1600 tamako-world-25d.webp */
  worldCoord?: { x: number; y: number };
  /** Preferred fan radius in world px when unfolding multiple scenes around this stage */
  pinFanRadius?: number;
  arcadeCoord?: { x: number; y: number };
  arcadeLabelAlign?: "left" | "right" | "top" | "bottom";
  kyotoCoord?: { lat: number; lng: number };
  linkedKyotoId?: string;
  linkedArcadeId?: string;
  realWorldRef: string;
  realWorldAddress?: string;
  descriptionZh: string;
  settingNoteZh: string;
  officialUrl?: string;
}

export type SceneIconKind =
  | "mochi"
  | "bird"
  | "flower"
  | "cup"
  | "camera"
  | "music"
  | "train"
  | "baton";

export interface StoryEvent {
  id: string;
  episodeId: string;
  order: number;
  titleZh: string;
  titleJa: string;
  sceneBadge: string;
  seasonTime: string;
  stillUrl: string;
  /** Primary stage ID on the unified 2400x1600 2.5D world map */
  worldStageId: string;
  arcadeLocationId?: string;
  kyotoLocationId?: string;
  characterIds: string[];
  tags: string[];
  summaryZh: string;
  quoteJa?: string;
  quoteZh?: string;
  staffNoteZh: string;
  pilgrimageTipZh?: string;
  tone: WagashiTone;
  icon: SceneIconKind;
}

export type CharMatchMode = "or" | "and";

export interface FilterState {
  work: "all" | WorkKind;
  episodeIds: string[];
  characterIds: string[];
  charMatch: CharMatchMode;
  query: string;
}
