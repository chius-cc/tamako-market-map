import type { CharacterCircle, Locale, WorldZone } from "../types/tamako";

export interface UiMessages {
  docTitle: string;
  brandTitle: string;
  brandSub: string;
  langSwitchAria: string;

  // Top HUD: Zones & Search & Reset
  zoneToolbarAria: string;
  zones: Record<"all" | "arcade" | "kamogawa" | "school" | "station", string>;
  scenesBadge: (matched: number, total: number) => string;
  resetAllFilters: string;
  searchOpenAria: string;
  searchCloseAria: string;
  searchPlaceholder: string;
  searchClearAria: string;

  // Top-Edge Character Avatar Filter Bar
  charBarAria: string;
  charAllBtn: string;
  charMoreNeighbors: (extraCount: number) => string;
  charMoreShort: string;
  charCoStarBtn: string;
  charCoStarTitle: string;
  charCoStarActiveHint: (names: string[]) => string;
  charPopoverTitle: string;
  charPopoverCloseAria: string;
  charCountUnit: (n: number) => string;
  circleLabels: Record<CharacterCircle, string>;

  // Bottom Episode Filmstrip Ribbon
  epRibbonAria: string;
  epAllBtn: string;
  epShortTags: Record<string, string>;
  epTooltipScenes: (n: number) => string;
  prevScene: string;
  nextScene: string;
  prevSceneAria: string;
  nextSceneAria: string;

  // 2.5D World Map Canvas & Pins
  mapRegionAria: string;
  zoomGroupAria: string;
  zoomInAria: string;
  zoomOutAria: string;
  fitAllAria: string;
  fitAllLabel: string;
  stackPinAria: (name: string, count: number) => string;
  scenePinAria: (epLabel: string, title: string) => string;
  mapEmptyTitle: string;
  mapEmptyReset: string;
  zoneCaptions: Record<Exclude<WorldZone, "all">, string>;

  // Anchored Polaroid Scene Popover & Lightbox
  popoverAria: string;
  popoverCloseAria: string;
  popoverStillAlt: (title: string) => string;
  popoverZoomStillHint: string;
  popoverFilterEpBtn: string;
  popoverFilterCharTitle: (name: string) => string;
  popoverPilgrimagePrefix: string;
  popoverGoogleMaps: string;
  popoverCollapseStackBtn: string;
  lightboxCloseAria: string;

  // Top-Right Directory Menu & Fullscreen Overlay
  menuOpenAria: string;
  menuCloseAria: string;
  menuDialogAria: string;
  menuTagline: string;
  menuTiles: {
    overviewTitle: string;
    overviewSub: string;
    loveStoryTitle: string;
    loveStorySub: string;
    coStarTitle: string;
    coStarSub: string;
    castTitle: string;
    castSub: string;
  };
  menuResourcesTitle: string;
  menuShortcutsAria: string;
  menuShortcuts: { key: string; label: string }[];
  menuLinks: {
    awesomeRepo: string;
    officialTv: string;
    officialMovie: string;
    sourceCode: string;
  };
  menuDisclaimer: string;
}

const EP_SHORT_TAGS_ZH: Record<string, string> = {
  ep01: "01",
  ep02: "02",
  ep03: "03",
  ep04: "04",
  ep05: "05",
  ep06: "06",
  ep07: "07",
  ep08: "08",
  ep09: "09",
  ep10: "10",
  ep11: "11",
  ep12: "12",
  short: "短篇",
  movie: "剧场版",
};

const EP_SHORT_TAGS_EN: Record<string, string> = {
  ep01: "01",
  ep02: "02",
  ep03: "03",
  ep04: "04",
  ep05: "05",
  ep06: "06",
  ep07: "07",
  ep08: "08",
  ep09: "09",
  ep10: "10",
  ep11: "11",
  ep12: "12",
  short: "Short",
  movie: "Movie",
};

const EP_SHORT_TAGS_JA: Record<string, string> = {
  ep01: "01",
  ep02: "02",
  ep03: "03",
  ep04: "04",
  ep05: "05",
  ep06: "06",
  ep07: "07",
  ep08: "08",
  ep09: "09",
  ep10: "10",
  ep11: "11",
  ep12: "12",
  short: "短編",
  movie: "劇場版",
};

export const UI_MESSAGES: Record<Locale, UiMessages> = {
  zh: {
    docTitle: "玉子市场交互式剧情地图 · Tamako Story World Map",
    brandTitle: "兔山剧情绘卷",
    brandSub: "玉子市场 · 玉子爱情故事",
    langSwitchAria: "切换界面语言",

    zoneToolbarAria: "地图片区快跳",
    zones: {
      all: "全域",
      arcade: "🍡 商店街",
      kamogawa: "🐢 鸭川・神社",
      school: "🏫 疏水・高校",
      station: "🚄 京都站",
    },
    scenesBadge: (m, t) => (m === t ? `${t} 幕名场面` : `${m} / ${t} 幕`),
    resetAllFilters: "重置",
    searchOpenAria: "展开台词或地点搜索",
    searchCloseAria: "收起搜索框",
    searchPlaceholder: "搜台词、纸杯电话、鸭川、店家…",
    searchClearAria: "清除搜索内容",

    charBarAria: "按人物筛选剧情",
    charAllBtn: "全员",
    charMoreNeighbors: (n) => `+ 街坊 (${n})`,
    charMoreShort: "+ 街坊",
    charCoStarBtn: "同框 +",
    charCoStarTitle: "开启后点击多位角色可筛选共同登场的对手戏 (AND)",
    charCoStarActiveHint: (names) =>
      names.length >= 2
        ? `同框筛选：${names.join(" × ")}`
        : "再点 1 位角色即可查看同框对手戏",
    charPopoverTitle: "选择兔山商店街与全篇登场人物（共 22 位）",
    charPopoverCloseAria: "关闭全部人物浮层",
    charCountUnit: (n) => `${n} 幕`,
    circleLabels: {
      kitashirakawa: "「たまや」北白川家",
      school: "兔山高校同级生",
      ooji: "「RICE CAKE Oh!ZEE」大路家",
      southern: "南国来的客人",
      arcade: "兔山商店街街坊店主",
    },

    epRibbonAria: "按集数与剧场版筛选",
    epAllBtn: "全部",
    epShortTags: EP_SHORT_TAGS_ZH,
    epTooltipScenes: (n) => `${n} 幕`,
    prevScene: "← 上一幕",
    nextScene: "下一幕 →",
    prevSceneAria: "上一幕剧情",
    nextSceneAria: "下一幕剧情",

    mapRegionAria: "玉子市场 2.5D 手绘交互式剧情地图",
    zoomGroupAria: "地图缩放控制",
    zoomInAria: "放大地图",
    zoomOutAria: "缩小地图",
    fitAllAria: "重置视角显示全图",
    fitAllLabel: "全图",
    stackPinAria: (name, count) => `${name}（${count} 幕剧情，点击展开）`,
    scenePinAria: (epLabel, title) => `${epLabel}：${title}`,
    mapEmptyTitle: "当前筛选条件下没有匹配的剧情幕次もち",
    mapEmptyReset: "恢复显示全部 43 幕",
    zoneCaptions: {
      arcade: "兔山商店街",
      kamogawa: "鸭川三角洲 ＆ 下鸭神社",
      school: "琵琶湖疏水 ＆ 兔山高校",
      station: "JR 京都站",
      postcards: "回忆明信片",
    },

    popoverAria: "剧情分镜详情气泡卡",
    popoverCloseAria: "关闭剧情气泡卡",
    popoverStillAlt: (title) => `${title} 动画剧照`,
    popoverZoomStillHint: "点击剧照放大查看",
    popoverFilterEpBtn: "只看本话动线",
    popoverFilterCharTitle: (name) => `点击筛选「${name}」登场剧情`,
    popoverPilgrimagePrefix: "现实取景：",
    popoverGoogleMaps: "Google 地图 ↗",
    popoverCollapseStackBtn: "收起展开",
    lightboxCloseAria: "关闭高清剧照预览",

    menuOpenAria: "打开导航目录",
    menuCloseAria: "关闭导航目录",
    menuDialogAria: "导航目录",
    menuTagline: "“人人都爱着某个人。” 在手绘 2.5D 兔山商店街与京都地图上，按人物与集数重温 43 幕名场面。",
    menuTiles: {
      overviewTitle: "全域剧情地图",
      overviewSub: "25 处舞台 · 43 幕名场面",
      loveStoryTitle: "玉子爱情故事",
      loveStorySub: "剧场版 7 幕动线",
      coStarTitle: "玉子 × 饼藏",
      coStarSub: "同框对手戏 (AND)",
      castTitle: "兔山街坊名鉴",
      castSub: "22 位登场人物一览",
    },
    menuResourcesTitle: "精选资料",
    menuShortcutsAria: "快捷键与手势提示",
    menuShortcuts: [
      { key: "拖拽", label: "平移地图" },
      { key: "滚轮", label: "缩放视角" },
      { key: "/", label: "搜索台词与地点" },
      { key: "Esc", label: "关闭浮层" },
    ],
    menuLinks: {
      awesomeRepo: "Awesome Tamako Market",
      officialTv: "动画官网",
      officialMovie: "剧场版官网",
      sourceCode: "GitHub",
    },
    menuDisclaimer: "非官方同人交互项目 · 原作 ©京都アニメーション／うさぎ山商店街",
  },

  en: {
    docTitle: "Tamako Market Interactive Story Map · World Guidebook",
    brandTitle: "Tamako World Map",
    brandSub: "Tamako Market · Love Story",
    langSwitchAria: "Switch interface language",

    zoneToolbarAria: "Jump to world region",
    zones: {
      all: "All World",
      arcade: "🍡 Arcade",
      kamogawa: "🐢 Kamogawa",
      school: "🏫 High School",
      station: "🚄 Kyoto Sta.",
    },
    scenesBadge: (m, t) => (m === t ? `${t} scenes` : `${m} / ${t}`),
    resetAllFilters: "Reset",
    searchOpenAria: "Open keyword search",
    searchCloseAria: "Collapse search input",
    searchPlaceholder: "Quote, paper-cup phone, Kamo River...",
    searchClearAria: "Clear search query",

    charBarAria: "Filter scenes by character",
    charAllBtn: "All Cast",
    charMoreNeighbors: (n) => `+ Cast (${n})`,
    charMoreShort: "+ Cast",
    charCoStarBtn: "Co-star +",
    charCoStarTitle: "Multi-select characters to see shared co-star scenes (AND)",
    charCoStarActiveHint: (names) =>
      names.length >= 2
        ? `Co-starring: ${names.join(" × ")}`
        : "Pick 1 more character to filter co-starring scenes",
    charPopoverTitle: "All 22 Neighbors & Cast Across Usagiyama",
    charPopoverCloseAria: "Close full cast popover",
    charCountUnit: (n) => `${n}`,
    circleLabels: {
      kitashirakawa: "Kitashirakawa Family ('Tamaya')",
      school: "Usagiyama High School Friends",
      ooji: "Ooji Family ('RICE CAKE Oh!ZEE')",
      southern: "Visitors from the Southern Island",
      arcade: "Usagiyama Arcade Shopkeepers",
    },

    epRibbonAria: "Filter scenes by episode or film",
    epAllBtn: "All",
    epShortTags: EP_SHORT_TAGS_EN,
    epTooltipScenes: (n) => `${n} scenes`,
    prevScene: "← Prev",
    nextScene: "Next →",
    prevSceneAria: "Previous story scene",
    nextSceneAria: "Next story scene",

    mapRegionAria: "Interactive 2.5D illustrated story map of Tamako Market",
    zoomGroupAria: "Map zoom controls",
    zoomInAria: "Zoom in map",
    zoomOutAria: "Zoom out map",
    fitAllAria: "Fit full storybook world map",
    fitAllLabel: "Fit",
    stackPinAria: (name, count) => `${name} (${count} scenes, click to fan out)`,
    scenePinAria: (epLabel, title) => `${epLabel}: ${title}`,
    mapEmptyTitle: "No matching scenes under the active filters, mochi!",
    mapEmptyReset: "Show all 43 scenes",
    zoneCaptions: {
      arcade: "Usagiyama Shopping Arcade",
      kamogawa: "Kamogawa Delta & Shrine",
      school: "Canal Walk & High School",
      station: "JR Kyoto Station",
      postcards: "Memory Postcards",
    },

    popoverAria: "Story scene details card",
    popoverCloseAria: "Close story scene card",
    popoverStillAlt: (title) => `Anime still for ${title}`,
    popoverZoomStillHint: "Click image to enlarge",
    popoverFilterEpBtn: "Trace This Episode",
    popoverFilterCharTitle: (name) => `Filter scenes featuring ${name}`,
    popoverPilgrimagePrefix: "Real spot: ",
    popoverGoogleMaps: "Google Maps ↗",
    popoverCollapseStackBtn: "Fold stack",
    lightboxCloseAria: "Close enlarged anime still",

    menuOpenAria: "Open navigation menu",
    menuCloseAria: "Close navigation menu",
    menuDialogAria: "Navigation menu",
    menuTagline: '"Everybody loves somebody." Explore 43 curated scenes across hand-painted Usagiyama Shopping Arcade & Kyoto.',
    menuTiles: {
      overviewTitle: "Full World Map",
      overviewSub: "25 Stages · 43 Scenes",
      loveStoryTitle: "Tamako Love Story",
      loveStorySub: "7-scene film route",
      coStarTitle: "Tamako × Mochizou",
      coStarSub: "Co-starring scenes (AND)",
      castTitle: "Usagiyama Cast",
      castSub: "All 22 neighbors & friends",
    },
    menuResourcesTitle: "Curated Links",
    menuShortcutsAria: "Keyboard & gesture shortcuts",
    menuShortcuts: [
      { key: "Drag", label: "Pan map" },
      { key: "Scroll", label: "Zoom" },
      { key: "/", label: "Search quotes & spots" },
      { key: "Esc", label: "Close overlay" },
    ],
    menuLinks: {
      awesomeRepo: "Awesome Tamako Market",
      officialTv: "TV Official Site",
      officialMovie: "Film Official Site",
      sourceCode: "GitHub",
    },
    menuDisclaimer: "Unofficial fan-made interactive map · Original © Kyoto Animation / Usagiyama Shopping District",
  },

  ja: {
    docTitle: "たまこまーけっと インタラクティブ物語マップ",
    brandTitle: "うさぎ山物語まっぷ",
    brandSub: "たまこまーけっと・ラブストーリー",
    langSwitchAria: "表示言語を切り替え",

    zoneToolbarAria: "マップエリアへジャンプ",
    zones: {
      all: "全景",
      arcade: "🍡 商店街",
      kamogawa: "🐢 鴨川・神社",
      school: "🏫 疏水・高校",
      station: "🚄 京都駅",
    },
    scenesBadge: (m, t) => (m === t ? `全 ${t} 幕` : `${m} / ${t} 幕`),
    resetAllFilters: "解除",
    searchOpenAria: "キーワード検索を開く",
    searchCloseAria: "検索欄を閉じる",
    searchPlaceholder: "セリフ、糸電話、鴨川、店名…",
    searchClearAria: "検索キーワードを消去",

    charBarAria: "キャラクターで場面を絞り込む",
    charAllBtn: "全員",
    charMoreNeighbors: (n) => `+ 街のみんな (${n})`,
    charMoreShort: "+ 全員",
    charCoStarBtn: "共演 +",
    charCoStarTitle: "ONにすると複数キャラが一緒に登場する場面（AND）を絞り込めます",
    charCoStarActiveHint: (names) =>
      names.length >= 2
        ? `共演絞り込み：${names.join(" × ")}`
        : "もう1人選ぶと共演シーンだけを表示します",
    charPopoverTitle: "うさぎ山商店街＆登場キャラクター一覧（全 22 人）",
    charPopoverCloseAria: "キャラクター一覧を閉じる",
    charCountUnit: (n) => `${n} 幕`,
    circleLabels: {
      kitashirakawa: "「たまや」北白川家",
      school: "うさぎ山高校の仲間たち",
      ooji: "「RICE CAKE Oh!ZEE」大路家",
      southern: "南の島からの客人",
      arcade: "うさぎ山商店街の店主たち",
    },

    epRibbonAria: "話数・劇場版で絞り込む",
    epAllBtn: "全話",
    epShortTags: EP_SHORT_TAGS_JA,
    epTooltipScenes: (n) => `${n} シーン`,
    prevScene: "← 前へ",
    nextScene: "次へ →",
    prevSceneAria: "前のシーンへ",
    nextSceneAria: "次のシーンへ",

    mapRegionAria: "たまこまーけっと 2.5D イラスト物語マップ",
    zoomGroupAria: "マップズーム操作",
    zoomInAria: "マップを拡大",
    zoomOutAria: "マップを縮小",
    fitAllAria: "全体を表示",
    fitAllLabel: "全体",
    stackPinAria: (name, count) => `${name}（${count} シーン・クリックで展開）`,
    scenePinAria: (epLabel, title) => `${epLabel}：${title}`,
    mapEmptyTitle: "条件に合うシーンが見つかりませんでしたもち",
    mapEmptyReset: "全 43 シーンを表示",
    zoneCaptions: {
      arcade: "うさぎ山商店街",
      kamogawa: "鴨川デルタ・下鴨神社",
      school: "琵琶湖疏水・うさぎ山高校",
      station: "JR京都駅",
      postcards: "思い出ポストカード",
    },

    popoverAria: "シーン詳細カード",
    popoverCloseAria: "シーン詳細カードを閉じる",
    popoverStillAlt: (title) => `${title} 場面スチール`,
    popoverZoomStillHint: "クリックで拡大",
    popoverFilterEpBtn: "この話の動線を見る",
    popoverFilterCharTitle: (name) => `「${name}」の登場シーンで絞る`,
    popoverPilgrimagePrefix: "聖地モデル：",
    popoverGoogleMaps: "Google マップ ↗",
    popoverCollapseStackBtn: "カードをまとめる",
    lightboxCloseAria: "拡大画像を閉じる",

    menuOpenAria: "ナビゲーションメニューを開く",
    menuCloseAria: "ナビゲーションメニューを閉じる",
    menuDialogAria: "ナビゲーションメニュー",
    menuTagline: "「だれもが、だれかを好きになる。」手描き2.5Dのうさぎ山商店街と京都マップで全43シーンをめぐろう。",
    menuTiles: {
      overviewTitle: "全景物語マップ",
      overviewSub: "25舞台・全43シーン",
      loveStoryTitle: "たまこラブストーリー",
      loveStorySub: "劇場版 7シーン動線",
      coStarTitle: "たまこ × もち蔵",
      coStarSub: "共演シーン絞り込み",
      castTitle: "うさぎ山のみんな",
      castSub: "全22キャラクター一覧",
    },
    menuResourcesTitle: "関連リンク",
    menuShortcutsAria: "操作・ショートカット案内",
    menuShortcuts: [
      { key: "ドラッグ", label: "マップ移動" },
      { key: "ホイール", label: "拡大縮小" },
      { key: "/", label: "セリフ・場所を検索" },
      { key: "Esc", label: "閉じる" },
    ],
    menuLinks: {
      awesomeRepo: "Awesome Tamako Market",
      officialTv: "TV公式サイト",
      officialMovie: "劇場版公式サイト",
      sourceCode: "GitHub",
    },
    menuDisclaimer: "非公式ファンメイドマップ · 原作 ©京都アニメーション／うさぎ山商店街",
  },
};
