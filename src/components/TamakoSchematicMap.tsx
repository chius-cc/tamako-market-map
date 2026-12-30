import { useI18n } from "../i18n";
import type { Locale } from "../types/tamako";

const CALLOUTS: Record<
  Locale,
  {
    arcadeTitleTop: string;
    arcadeTitleSub: string;
    mapBubble: string;
    bathhouse: string;
    fish: string;
    tofu: string;
    flower: string;
    record: string;
    toy: string;
    udon: string;
    meat: string;
    saba: string;
    rival: string;
    stringPhone: string;
    legendTitle: string;
    legendStamp: string;
    legendRoute: string;
    toEast: string;
    kamogawaZone: string;
    kamoRiver: string;
    takanoRiver: string;
    kamogawaMain: string;
    steppingStones: string;
    shimogamo: string;
    demachiBridge: string;
    kawaiBridge: string;
    kamoOhashi: string;
    demachiyanagi: string;
    keihanLine: string;
    schoolZone: string;
    biwakoCanal: string;
    fujinomori: string;
    shidanBridge: string;
    kitoroBridge: string;
    highSchool: string;
    highSchoolSub: string;
    stationZone: string;
    shinkansen: string;
    kyotoStationSub: string;
    postcardIsland: string;
    postcardIslandSub: string;
    postcardBeach: string;
    postcardBeachSub: string;
  }
> = {
  zh: {
    arcadeTitleTop: "うさぎ山",
    arcadeTitleSub: "商店街",
    mapBubble: "まっぷ",
    bathhouse: "钱汤澡堂",
    fish: "鲜鱼铺",
    tofu: "豆腐铺",
    flower: "街坊花店",
    record: "唱片・咖啡",
    toy: "老牌玩具店",
    udon: "暖汤乌冬面",
    meat: "现炸可乐饼・肉铺",
    saba: "サバさん",
    rival: "死对头年糕店",
    stringPhone: "二楼纸杯电话",
    legendTitle: "手账图例",
    legendStamp: "点击圆章展开分镜",
    legendRoute: "单集/同框针脚动线",
    toEast: "出东口过桥即达 ⇢",
    kamogawaZone: "鸭川三角洲 ＆ 下鸭神社",
    kamoRiver: "贺茂川",
    takanoRiver: "高野川",
    kamogawaMain: "鸭川",
    steppingStones: "跳乌龟石",
    shimogamo: "下鸭神社・糺之森",
    demachiBridge: "出町桥",
    kawaiBridge: "河合桥",
    kamoOhashi: "贺茂大桥",
    demachiyanagi: "京阪 出町柳站",
    keihanLine: "京阪本线（往南约 20 分）",
    schoolZone: "琵琶湖疏水 ＆ 兔山高校",
    biwakoCanal: "琵琶湖疏水",
    fujinomori: "京阪 藤森站",
    shidanBridge: "师团桥",
    kitoroBridge: "キトロ桥",
    highSchool: "兔山高校",
    highSchoolSub: "接力棒部・羽毛球部・高三教室",
    stationZone: "JR 京都站",
    shinkansen: "东海道新干线月台",
    kyotoStationSub: "南北自由通路・新干线中央口",
    postcardIsland: "南国之岛",
    postcardIslandSub: "莫奇马兹王国 · 附映短片",
    postcardBeach: "真夏夜之海滩",
    postcardBeachSub: "临海学校 · 夏夜烟火",
  },
  en: {
    arcadeTitleTop: "うさぎ山",
    arcadeTitleSub: "商店街",
    mapBubble: "MAP",
    bathhouse: "Public Bathhouse",
    fish: "Fishmonger",
    tofu: "Tofu Shop",
    flower: "Flower Shop",
    record: "Records & Cafe",
    toy: "Toy Shop",
    udon: "Udon Noodles",
    meat: "Butcher & Croquettes",
    saba: "Saba-san",
    rival: "Rival Mochi Shops",
    stringPhone: "2F Paper-Cup Phone",
    legendTitle: "Map Legend",
    legendStamp: "Click stamp to unfold scenes",
    legendRoute: "Chronological story route",
    toEast: "East exit to river ⇢",
    kamogawaZone: "Kamogawa Delta & Shrine",
    kamoRiver: "Kamo River",
    takanoRiver: "Takano River",
    kamogawaMain: "Kamogawa",
    steppingStones: "Turtle Stepping Stones",
    shimogamo: "Shimogamo Shrine",
    demachiBridge: "Demachi Br.",
    kawaiBridge: "Kawai Br.",
    kamoOhashi: "Kamo Ohashi",
    demachiyanagi: "Keihan Demachiyanagi",
    keihanLine: "Keihan Main Line (~20 min south)",
    schoolZone: "Biwako Canal & High School",
    biwakoCanal: "Biwako Canal",
    fujinomori: "Fujinomori Sta.",
    shidanBridge: "Shidan Br.",
    kitoroBridge: "Kitoro Br.",
    highSchool: "Usagiyama High School",
    highSchoolSub: "Baton Club · Pool · Senior Class",
    stationZone: "JR Kyoto Station",
    shinkansen: "Tokaido Shinkansen Platform",
    kyotoStationSub: "Central Concourse & Track Gate",
    postcardIsland: "Southern Island",
    postcardIslandSub: "Mochimazzi Kingdom · Short Film",
    postcardBeach: "Midsummer Beach",
    postcardBeachSub: "Seaside Trip · Fireworks Night",
  },
  ja: {
    arcadeTitleTop: "うさぎ山",
    arcadeTitleSub: "商店街",
    mapBubble: "まっぷ",
    bathhouse: "お風呂屋さん",
    fish: "お魚屋さん",
    tofu: "お豆腐屋さん",
    flower: "お花屋さん",
    record: "レコード屋さん",
    toy: "おもちゃ屋さん",
    udon: "おうどん屋さん",
    meat: "お肉屋さん",
    saba: "サバさん",
    rival: "ライバルもち屋",
    stringPhone: "二階の糸電話",
    legendTitle: "まっぷ案内",
    legendStamp: "スタンプで場面を展開",
    legendRoute: "物語の足どりルート",
    toEast: "東口からすぐ ⇢",
    kamogawaZone: "鴨川デルタ・下鴨神社",
    kamoRiver: "賀茂川",
    takanoRiver: "高野川",
    kamogawaMain: "鴨川",
    steppingStones: "飛び石（カメさん）",
    shimogamo: "下鴨神社・糺の森",
    demachiBridge: "出町橋",
    kawaiBridge: "河合橋",
    kamoOhashi: "賀茂大橋",
    demachiyanagi: "京阪 出町柳駅",
    keihanLine: "京阪本線（南へ約20分）",
    schoolZone: "琵琶湖疏水・うさぎ山高校",
    biwakoCanal: "琵琶湖疏水",
    fujinomori: "京阪 藤森駅",
    shidanBridge: "師団橋",
    kitoroBridge: "キトロ橋",
    highSchool: "うさぎ山高校",
    highSchoolSub: "バトン部・プール・3年教室",
    stationZone: "JR京都駅",
    shinkansen: "東海道新幹線ホーム",
    kyotoStationSub: "中央口・南北自由通路",
    postcardIsland: "南の島",
    postcardIslandSub: "モチマッヅィ王国・短編舞台",
    postcardBeach: "真夏の海辺",
    postcardBeachSub: "臨海学校・花火の夜",
  },
};

function AvatarMedallion({
  id,
  cx,
  cy,
  r = 40,
  src,
  ringColor,
  bgColor,
}: {
  id: string;
  cx: number;
  cy: number;
  r?: number;
  src: string;
  ringColor: string;
  bgColor: string;
}) {
  const clipId = `map-av-${id}`;
  return (
    <g className="tamako-map-medallion">
      <defs>
        <clipPath id={clipId}>
          <circle cx={cx} cy={cy} r={r - 4} />
        </clipPath>
      </defs>
      <circle
        cx={cx}
        cy={cy + 3}
        r={r + 1}
        fill="rgba(142, 76, 40, 0.10)"
      />
      <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" />
      <circle
        cx={cx}
        cy={cy}
        r={r - 2}
        fill={bgColor}
        stroke={ringColor}
        strokeWidth="2.5"
        strokeDasharray="6 3"
      />
      <image
        href={src}
        x={cx - (r - 4)}
        y={cy - (r - 4)}
        width={(r - 4) * 2}
        height={(r - 4) * 2}
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#${clipId})`}
      />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3"
      />
    </g>
  );
}

/**
 * Pure SVG schematic world map crafted strictly in the visual idiom of the
 * official `tamakomarket.com/img/map/bg.png` ("うさぎ山商店街まっぷ"):
 * - Warm ivory washi sheet with generous breathing room
 * - Coral-salmon dashed street corridors & lime-green stitched shop tabs
 * - Circular shopkeeper portrait medallions & hand-drawn callout arrows
 * - Official Saba-san intersection motif & "ライバルもち屋" starburst + 2F string phone
 * - Seamless schematic extension to Y-shaped Kamogawa Delta, Keihan Line, Fushimi Canal/School & JR Kyoto Station
 */
export function TamakoSchematicMap({
  width,
  height,
}: {
  width: number;
  height: number;
}) {
  const { locale } = useI18n();
  const c = CALLOUTS[locale];

  // Official jagged 14-point comic burst around (1395, 1035) for "ライバルもち屋"
  const burstPoints = (() => {
    const cx = 1395;
    const cy = 1035;
    const pts: string[] = [];
    const total = 24;
    for (let i = 0; i < total; i++) {
      const ang = (i / total) * Math.PI * 2;
      const rx = i % 2 === 0 ? 78 : 60;
      const ry = i % 2 === 0 ? 48 : 35;
      pts.push(
        `${(cx + Math.cos(ang) * rx).toFixed(1)},${(cy + Math.sin(ang) * ry).toFixed(1)}`
      );
    }
    return pts.join(" ");
  })();

  return (
    <svg
      className="tamako-schematic-svg"
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      aria-hidden="true"
    >
      <defs>
        {/* Subtle warm washi paper grain & soft drop shadow */}
        <pattern
          id="tamako-washi-dots"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="4" cy="4" r="1.15" fill="rgba(216, 189, 163, 0.30)" />
          <circle cx="16" cy="16" r="0.95" fill="rgba(238, 159, 128, 0.16)" />
        </pattern>

        <pattern
          id="tamako-tape-mint"
          width="12"
          height="12"
          patternTransform="rotate(35)"
          patternUnits="userSpaceOnUse"
        >
          <rect width="12" height="12" fill="#D5F6EE" />
          <rect width="5" height="12" fill="#9EE6D7" opacity="0.65" />
        </pattern>

        <pattern
          id="tamako-tape-sakura"
          width="12"
          height="12"
          patternTransform="rotate(-35)"
          patternUnits="userSpaceOnUse"
        >
          <rect width="12" height="12" fill="#FFE2E7" />
          <rect width="5" height="12" fill="#FFB3BF" opacity="0.65" />
        </pattern>

        <clipPath id="postcard-clip-island">
          <rect x="115" y="168" width="320" height="176" rx="12" />
        </clipPath>

        <clipPath id="postcard-clip-beach">
          <rect x="115" y="578" width="320" height="176" rx="12" />
        </clipPath>

        <marker
          id="callout-arrow"
          viewBox="0 0 12 12"
          refX="9"
          refY="6"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path
            d="M 1 2 L 10 6 L 1 10"
            fill="none"
            stroke="#E76838"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>
      </defs>

      {/* =====================================================================
          0. WARM WASHI SHEET BASE + TOP 3-COLOR AWNING BORDER
         ===================================================================== */}
      <rect
        x="16"
        y="16"
        width={width - 32}
        height={height - 32}
        rx="38"
        fill="#FFFDF7"
        stroke="#EAD8C0"
        strokeWidth="3"
      />
      <rect
        x="16"
        y="16"
        width={width - 32}
        height={height - 32}
        rx="38"
        fill="url(#tamako-washi-dots)"
      />
      {/* Inner notebook stitch frame */}
      <rect
        x="34"
        y="34"
        width={width - 68}
        height={height - 68}
        rx="28"
        fill="none"
        stroke="#E9CDB5"
        strokeWidth="2"
        strokeDasharray="10 8"
      />

      {/* =====================================================================
          1. LEFT COLUMN: TWO WASHI-TAPED MEMORY POSTCARDS + JR KYOTO STATION
         ===================================================================== */}

      {/* Postcard 1: Southern Island (Mochimazzi Kingdom) */}
      <g transform="rotate(-2.2 275 280)">
        <rect
          x="98"
          y="150"
          width="354"
          height="262"
          rx="18"
          fill="rgba(142, 76, 40, 0.08)"
          transform="translate(4 6)"
        />
        <rect
          x="98"
          y="150"
          width="354"
          height="262"
          rx="18"
          fill="#FFFFFF"
          stroke="#EDD18F"
          strokeWidth="2.5"
        />
        <image
          href="/images/stills/ev-s01-southern-island.webp"
          x="115"
          y="168"
          width="320"
          height="176"
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#postcard-clip-island)"
          opacity="0.92"
        />
        <rect
          x="115"
          y="168"
          width="320"
          height="176"
          rx="12"
          fill="none"
          stroke="#F4DFB0"
          strokeWidth="2"
        />
        {/* Washi tape at top */}
        <rect
          x="212"
          y="134"
          width="126"
          height="28"
          rx="4"
          fill="url(#tamako-tape-mint)"
          stroke="#8AD5C5"
          strokeWidth="1"
          opacity="0.92"
        />
        <text
          x="275"
          y="372"
          textAnchor="middle"
          fill="#13463F"
          fontSize="22"
          fontWeight="900"
        >
          ✦ {c.postcardIsland}
        </text>
        <text
          x="275"
          y="396"
          textAnchor="middle"
          fill="#8A5A36"
          fontSize="14.5"
          fontWeight="700"
        >
          {c.postcardIslandSub}
        </text>
      </g>

      {/* Postcard 2: Midsummer Fireworks Beach */}
      <g transform="rotate(1.8 275 690)">
        <rect
          x="98"
          y="560"
          width="354"
          height="262"
          rx="18"
          fill="rgba(142, 76, 40, 0.08)"
          transform="translate(4 6)"
        />
        <rect
          x="98"
          y="560"
          width="354"
          height="262"
          rx="18"
          fill="#FFFFFF"
          stroke="#EDD18F"
          strokeWidth="2.5"
        />
        <image
          href="/images/stills/ev-05-fireworks-confession.webp"
          x="115"
          y="578"
          width="320"
          height="176"
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#postcard-clip-beach)"
          opacity="0.92"
        />
        <rect
          x="115"
          y="578"
          width="320"
          height="176"
          rx="12"
          fill="none"
          stroke="#F4DFB0"
          strokeWidth="2"
        />
        {/* Sakura washi tape at top */}
        <rect
          x="212"
          y="544"
          width="126"
          height="28"
          rx="4"
          fill="url(#tamako-tape-sakura)"
          stroke="#F3A6B3"
          strokeWidth="1"
          opacity="0.92"
        />
        <text
          x="275"
          y="782"
          textAnchor="middle"
          fill="#993338"
          fontSize="22"
          fontWeight="900"
        >
          ✦ {c.postcardBeach}
        </text>
        <text
          x="275"
          y="806"
          textAnchor="middle"
          fill="#8A5A36"
          fontSize="14.5"
          fontWeight="700"
        >
          {c.postcardBeachSub}
        </text>
      </g>

      {/* Bottom-Left Stitched Schematic Card: JR Kyoto Station */}
      <g>
        <rect
          x="84"
          y="965"
          width="392"
          height="545"
          rx="30"
          fill="#FFF9FA"
          stroke="#EE9F80"
          strokeWidth="3"
          strokeDasharray="12 8"
        />
        {/* Zone Pill Header */}
        <rect
          x="156"
          y="945"
          width="248"
          height="42"
          rx="21"
          fill="#FFFFFF"
          stroke="#F29C9F"
          strokeWidth="2.5"
        />
        <text
          x="280"
          y="973"
          textAnchor="middle"
          fill="#993338"
          fontSize="21"
          fontWeight="900"
        >
          {c.stationZone}
        </text>

        {/* Minimalist Kyoto Tower + Glass Concourse Roof Schematic */}
        <g stroke="#6A9BC3" strokeWidth="2.5" fill="none" opacity="0.82">
          {/* Kyoto Tower silhouette */}
          <path d="M 380 1125 L 386 1055 L 394 1055 L 400 1125" />
          <rect x="377" y="1044" width="26" height="11" rx="5" fill="#E3F3FD" />
          <line x1="390" y1="1018" x2="390" y2="1044" stroke="#E76838" />
          {/* Station concourse arch */}
          <path
            d="M 122 1155 Q 280 1065 438 1155"
            stroke="#5D92BE"
            strokeWidth="3"
            strokeDasharray="8 5"
          />
          <line x1="122" y1="1155" x2="438" y2="1155" />
        </g>

        {/* Schematic Shinkansen Track Line */}
        <line
          x1="110"
          y1="1335"
          x2="450"
          y2="1335"
          stroke="#2E62A2"
          strokeWidth="8"
          strokeLinecap="round"
          opacity="0.22"
        />
        <line
          x1="110"
          y1="1335"
          x2="450"
          y2="1335"
          stroke="#2E62A2"
          strokeWidth="3.5"
          strokeDasharray="14 8"
          strokeLinecap="round"
        />
        {/* Platform stitched green box (same language as arcade shops!) */}
        <rect
          x="132"
          y="1210"
          width="296"
          height="86"
          rx="18"
          fill="#FFFFFF"
          stroke="#95CE54"
          strokeWidth="3"
          strokeDasharray="9 6"
        />
        <text
          x="280"
          y="1262"
          textAnchor="middle"
          fill="#8E4C28"
          fontSize="21"
          fontWeight="900"
        >
          {c.shinkansen}
        </text>
        <text
          x="280"
          y="1378"
          textAnchor="middle"
          fill="#8A5A36"
          fontSize="15.5"
          fontWeight="700"
        >
          {c.kyotoStationSub}
        </text>

        {/* Cute paper-cup string phone doodle at platform */}
        <g transform="translate(155, 1415)">
          <polygon
            points="0,8 22,2 22,26 0,20"
            fill="#FFFFFF"
            stroke="#BF3B5E"
            strokeWidth="2.2"
          />
          <path
            d="M 22 14 Q 125 -8 228 14"
            fill="none"
            stroke="#BF3B5E"
            strokeWidth="2.4"
            strokeDasharray="5 4"
          />
          <polygon
            points="250,8 228,2 228,26 250,20"
            fill="#FFFFFF"
            stroke="#BF3B5E"
            strokeWidth="2.2"
          />
          <text
            x="125"
            y="40"
            textAnchor="middle"
            fill="#BF3B5E"
            fontSize="14.5"
            fontWeight="800"
          >
            「もち蔵、大好き！」
          </text>
        </g>
      </g>

      {/* =====================================================================
          2. CENTER HERO: OFFICIAL "うさぎ山商店街まっぷ" SCHEMATIC
             (100% topological match to tamakomarket.com/img/map/bg.png)
         ===================================================================== */}

      {/* Soft cream corridor fill so street interior subtly stands out on washi */}
      <path
        d="M 555 250 H 1465 V 320 H 1042 V 995 H 1465 V 1075 H 1042 V 1495 H 938 V 1075 H 580 V 995 H 938 V 320 H 555 Z"
        fill="#FAF4E4"
        opacity="0.65"
      />

      {/* Handcrafted Puffy Official Map Wordmark (Top-Left of Arcade) */}
      <g transform="translate(570, 96)">
        {/* Bunny ears on う */}
        <path
          d="M 26 22 C 18 -2, 32 -6, 36 16 M 40 18 C 44 -4, 58 0, 48 22"
          fill="#FFE4DF"
          stroke="#F49B85"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <text
          x="18"
          y="64"
          fontSize="54"
          fontWeight="900"
          fill="#FFFFFF"
          stroke="#F49B85"
          strokeWidth="11"
          strokeLinejoin="round"
          paintOrder="stroke"
          letterSpacing="3"
        >
          {c.arcadeTitleTop}
        </text>
        <text
          x="56"
          y="120"
          fontSize="48"
          fontWeight="900"
          fill="#FFFFFF"
          stroke="#F49B85"
          strokeWidth="10"
          strokeLinejoin="round"
          paintOrder="stroke"
          letterSpacing="4"
        >
          {c.arcadeTitleSub}
        </text>
        {/* Tilted oval "まっぷ" speech-bubble stamp */}
        <g transform="translate(302, 56) rotate(-8)">
          <ellipse
            cx="0"
            cy="0"
            rx="58"
            ry="38"
            fill="#FFF6F3"
            stroke="#F49B85"
            strokeWidth="4"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="50"
            ry="31"
            fill="none"
            stroke="#F7B7A6"
            strokeWidth="2"
            strokeDasharray="5 3"
          />
          <text
            x="0"
            y="9"
            textAnchor="middle"
            fill="#E8846B"
            fontSize="26"
            fontWeight="900"
          >
            {c.mapBubble}
          </text>
        </g>
      </g>

      {/* Official Salmon-Coral Dashed Street Outlines */}
      <g
        fill="none"
        stroke="#EE9F80"
        strokeWidth="4.2"
        strokeDasharray="15 10"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* North street top edge (broken at Usayu 1200..1280) */}
        <line x1="555" y1="250" x2="1200" y2="250" />
        <line x1="1280" y1="250" x2="1465" y2="250" />

        {/* North street bottom edge -> West wall of Main Arcade down to Crossroad */}
        <path d="M 555 320 H 938 V 995 H 580" />

        {/* North street bottom edge -> East wall of Main Arcade down to East Alley */}
        <path d="M 1465 320 H 1042 V 995 H 1355" />

        {/* South-West block: Crossroad south edge -> West wall down to bottom */}
        <path d="M 580 1075 H 938 V 1495 H 680" />

        {/* South-East block: East Alley south edge -> East wall down to bottom */}
        <path d="M 1355 1075 H 1042 V 1495 H 1450" />
      </g>

      {/* Official Double Wavy Shortcuts (North street & South alley) */}
      <g
        fill="none"
        stroke="#EE9F80"
        strokeWidth="3.2"
        strokeDasharray="8 6"
        strokeLinecap="round"
      >
        {/* North street wavy crossing */}
        <path d="M 1085 218 Q 1112 285 1090 355" />
        <path d="M 1102 218 Q 1129 285 1107 355" />
        {/* South-west wavy alley between Tokiwado & Miyako Udon */}
        <path d="M 815 1295 Q 900 1320 985 1295 T 1145 1295" />
        <path d="M 815 1310 Q 900 1335 985 1310 T 1145 1310" />
      </g>

      {/* Entrance Arch Miniature Twin-Rabbit Signboard Badge */}
      <g transform="translate(990, 232)">
        <rect
          x="-64"
          y="-22"
          width="128"
          height="32"
          rx="14"
          fill="#5B8FD6"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <circle cx="0" cy="-6" r="8.5" fill="#FFF3B8" />
        {/* Left & Right White Bunny Silhouettes */}
        <g fill="#FFFFFF">
          <circle cx="-30" cy="-4" r="5.5" />
          <ellipse cx="-32.5" cy="-12" rx="1.8" ry="4.5" transform="rotate(-12 -32.5 -12)" />
          <ellipse cx="-27.5" cy="-12" rx="1.8" ry="4.5" transform="rotate(12 -27.5 -12)" />
          <circle cx="30" cy="-4" r="5.5" />
          <ellipse cx="27.5" cy="-12" rx="1.8" ry="4.5" transform="rotate(-12 27.5 -12)" />
          <ellipse cx="32.5" cy="-12" rx="1.8" ry="4.5" transform="rotate(12 32.5 -12)" />
        </g>
      </g>

      {/* 1. USAYU (North-East Bathhouse) */}
      <g>
        <path
          d="M 1202 250 V 105 M 1278 250 V 105"
          fill="none"
          stroke="#95CE54"
          strokeWidth="3.4"
          strokeDasharray="9 6"
          strokeLinecap="round"
        />
        <text
          x="1240"
          y="138"
          textAnchor="middle"
          fill="#8E4C28"
          fontSize="24"
          fontWeight="900"
        >
          う
        </text>
        <text
          x="1240"
          y="168"
          textAnchor="middle"
          fill="#8E4C28"
          fontSize="24"
          fontWeight="900"
        >
          さ
        </text>
        <text
          x="1240"
          y="198"
          textAnchor="middle"
          fill="#8E4C28"
          fontSize="24"
          fontWeight="900"
        >
          湯
        </text>
        <AvatarMedallion
          id="choji"
          cx={1152}
          cy={115}
          r={42}
          src="/images/avatars/usayu_choji.webp"
          ringColor="#A5D96A"
          bgColor="#E9F8D4"
        />
        <AvatarMedallion
          id="sayuri"
          cx={1328}
          cy={115}
          r={42}
          src="/images/avatars/usayu_sayuri.webp"
          ringColor="#A5D96A"
          bgColor="#E9F8D4"
        />
        <path
          d="M 1425 148 Q 1395 142 1378 134"
          fill="none"
          stroke="#E76838"
          strokeWidth="2.4"
          strokeLinecap="round"
          markerEnd="url(#callout-arrow)"
        />
        <text
          x="1455"
          y="174"
          textAnchor="middle"
          fill="#E76838"
          fontSize="16"
          fontWeight="800"
          transform="rotate(5 1455 174)"
        >
          {c.bathhouse}
        </text>
      </g>

      {/* 2. SASHIMI (Left Shop 1 - Fishmonger) */}
      <g>
        <path
          d="M 730 378 H 938 M 730 452 H 938"
          fill="none"
          stroke="#95CE54"
          strokeWidth="3.4"
          strokeDasharray="9 6"
          strokeLinecap="round"
        />
        <rect x="732" y="381" width="204" height="68" rx="10" fill="#FFFFFF" opacity="0.82" />
        <text x="822" y="424" textAnchor="middle" fill="#8E4C28" fontSize="24" fontWeight="900">
          さ し み
        </text>
        <AvatarMedallion
          id="mari"
          cx={595}
          cy={415}
          r={40}
          src="/images/avatars/sashimi_mari.webp"
          ringColor="#8ED8C8"
          bgColor="#E6FAF6"
        />
        <AvatarMedallion
          id="takashi"
          cx={682}
          cy={415}
          r={40}
          src="/images/avatars/sashimi_uotani.webp"
          ringColor="#8ED8C8"
          bgColor="#E6FAF6"
        />
        <path
          d="M 665 344 Q 642 352 634 370"
          fill="none"
          stroke="#E76838"
          strokeWidth="2.4"
          strokeLinecap="round"
          markerEnd="url(#callout-arrow)"
        />
        <text x="705" y="340" textAnchor="middle" fill="#E76838" fontSize="16" fontWeight="800">
          {c.fish}
        </text>
      </g>

      {/* 3. SHIMIZUYA (Left Shop 2 - Tofu) */}
      <g>
        <path
          d="M 730 538 H 938 M 730 612 H 938"
          fill="none"
          stroke="#95CE54"
          strokeWidth="3.4"
          strokeDasharray="9 6"
          strokeLinecap="round"
        />
        <rect x="732" y="541" width="204" height="68" rx="10" fill="#FFFFFF" opacity="0.82" />
        <text x="822" y="584" textAnchor="middle" fill="#8E4C28" fontSize="24" fontWeight="900">
          清 水 屋
        </text>
        <AvatarMedallion
          id="tomio"
          cx={678}
          cy={575}
          r={42}
          src="/images/avatars/shimizuya_tomio.webp"
          ringColor="#F2B895"
          bgColor="#FFF1E6"
        />
        <path
          d="M 596 516 Q 618 525 634 540"
          fill="none"
          stroke="#E76838"
          strokeWidth="2.4"
          strokeLinecap="round"
          markerEnd="url(#callout-arrow)"
        />
        <text x="582" y="508" textAnchor="middle" fill="#E76838" fontSize="16" fontWeight="800">
          {c.tofu}
        </text>
      </g>

      {/* 4. FLORIST PRINCESS (Left Shop 3 - Flower Shop) */}
      <g>
        <path
          d="M 720 695 H 938 M 720 775 H 938"
          fill="none"
          stroke="#95CE54"
          strokeWidth="3.4"
          strokeDasharray="9 6"
          strokeLinecap="round"
        />
        <rect x="722" y="698" width="214" height="74" rx="10" fill="#FFFFFF" opacity="0.82" />
        <text x="818" y="730" textAnchor="middle" fill="#8E4C28" fontSize="19" fontWeight="900">
          フローリスト
        </text>
        <text x="818" y="756" textAnchor="middle" fill="#8E4C28" fontSize="19" fontWeight="900">
          プリンセス
        </text>
        <AvatarMedallion
          id="kaoru"
          cx={672}
          cy={735}
          r={42}
          src="/images/avatars/kaoru.webp"
          ringColor="#E8DF86"
          bgColor="#FDFBE0"
        />
        <path
          d="M 762 664 Q 732 666 712 686"
          fill="none"
          stroke="#E76838"
          strokeWidth="2.4"
          strokeLinecap="round"
          markerEnd="url(#callout-arrow)"
        />
        <text x="816" y="668" textAnchor="middle" fill="#E76838" fontSize="16" fontWeight="800">
          {c.flower}
        </text>
      </g>

      {/* 5. STAR & CLOWN (Left Shop 4 - Record Cafe) */}
      <g>
        <path
          d="M 730 858 H 938 M 730 932 H 938"
          fill="none"
          stroke="#95CE54"
          strokeWidth="3.4"
          strokeDasharray="9 6"
          strokeLinecap="round"
        />
        <rect x="732" y="861" width="204" height="68" rx="10" fill="#FFFFFF" opacity="0.82" />
        <text x="822" y="904" textAnchor="middle" fill="#8E4C28" fontSize="22" fontWeight="900">
          星とピエロ
        </text>
        <AvatarMedallion
          id="yaobi"
          cx={678}
          cy={895}
          r={42}
          src="/images/avatars/yaobi.webp"
          ringColor="#8ECBE3"
          bgColor="#E4F5FC"
        />
        <path
          d="M 594 948 Q 616 942 634 926"
          fill="none"
          stroke="#E76838"
          strokeWidth="2.4"
          strokeLinecap="round"
          markerEnd="url(#callout-arrow)"
        />
        <text x="585" y="972" textAnchor="middle" fill="#E76838" fontSize="16" fontWeight="800">
          {c.record}
        </text>
      </g>

      {/* 6. CENTRAL CROSSROAD: OFFICIAL SABA-SAN SILHOUETTE */}
      <g transform="translate(990, 1035)">
        <g transform="rotate(-18)">
          <path
            d="M 0 -58 C 28 -36, 36 8, 18 42 L 36 66 L 6 54 L -18 70 L -8 42 C -32 14, -26 -32, 0 -58 Z"
            fill="#F0FBFF"
            stroke="#9BE0F8"
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <path
            d="M 0 -58 C 28 -36, 36 8, 18 42 L 36 66 L 6 54 L -18 70 L -8 42 C -32 14, -26 -32, 0 -58 Z"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
          <circle cx="-6" cy="-30" r="3.5" fill="#77C9E8" />
        </g>
        <path
          d="M 92 -42 Q 64 -40 42 -22"
          fill="none"
          stroke="#E76838"
          strokeWidth="2.4"
          strokeLinecap="round"
          markerEnd="url(#callout-arrow)"
        />
        <text x="132" y="-38" textAnchor="middle" fill="#E76838" fontSize="16" fontWeight="800">
          {c.saba}
        </text>
      </g>

      {/* 7. TOKIWADO (Left Shop 5 - Toy Shop) */}
      <g>
        <path
          d="M 730 1153 H 938 M 730 1227 H 938"
          fill="none"
          stroke="#95CE54"
          strokeWidth="3.4"
          strokeDasharray="9 6"
          strokeLinecap="round"
        />
        <rect x="732" y="1156" width="204" height="68" rx="10" fill="#FFFFFF" opacity="0.82" />
        <text x="822" y="1199" textAnchor="middle" fill="#8E4C28" fontSize="23" fontWeight="900">
          ト キ ワ 堂
        </text>
        <AvatarMedallion
          id="nobuhiko"
          cx={678}
          cy={1190}
          r={42}
          src="/images/avatars/tokiwa_nobuhiko.webp"
          ringColor="#DFD874"
          bgColor="#FAF8D8"
        />
        <path
          d="M 718 1118 Q 694 1124 684 1142"
          fill="none"
          stroke="#E76838"
          strokeWidth="2.4"
          strokeLinecap="round"
          markerEnd="url(#callout-arrow)"
        />
        <text x="772" y="1116" textAnchor="middle" fill="#E76838" fontSize="16" fontWeight="800">
          {c.toy}
        </text>
      </g>

      {/* 8. MIYAKO UDON (Left Shop 6 - Udon Shop) */}
      <g>
        <path
          d="M 720 1363 H 938 M 720 1437 H 938"
          fill="none"
          stroke="#95CE54"
          strokeWidth="3.4"
          strokeDasharray="9 6"
          strokeLinecap="round"
        />
        <rect x="722" y="1366" width="214" height="68" rx="10" fill="#FFFFFF" opacity="0.82" />
        <text x="818" y="1409" textAnchor="middle" fill="#8E4C28" fontSize="21" fontWeight="900">
          みやこうどん
        </text>
        <AvatarMedallion
          id="tadanao"
          cx={672}
          cy={1400}
          r={42}
          src="/images/avatars/miyako_tadanao.webp"
          ringColor="#E8B89A"
          bgColor="#FDF0E7"
        />
        <path
          d="M 592 1344 Q 614 1352 628 1368"
          fill="none"
          stroke="#E76838"
          strokeWidth="2.4"
          strokeLinecap="round"
          markerEnd="url(#callout-arrow)"
        />
        <text x="580" y="1334" textAnchor="middle" fill="#E76838" fontSize="16" fontWeight="800">
          {c.udon}
        </text>
      </g>

      {/* 9. JUST MEAT (South-East Shop opposite Tokiwado) */}
      <g>
        <path
          d="M 1042 1168 H 1252 M 1042 1242 H 1252"
          fill="none"
          stroke="#95CE54"
          strokeWidth="3.4"
          strokeDasharray="9 6"
          strokeLinecap="round"
        />
        <rect x="1044" y="1171" width="206" height="68" rx="10" fill="#FFFFFF" opacity="0.82" />
        <text x="1156" y="1201" textAnchor="middle" fill="#8E4C28" fontSize="20" fontWeight="900">
          ジャスト
        </text>
        <text x="1156" y="1226" textAnchor="middle" fill="#8E4C28" fontSize="20" fontWeight="900">
          ミート
        </text>
        <AvatarMedallion
          id="fumiko"
          cx={1294}
          cy={1205}
          r={42}
          src="/images/avatars/justmeat_fumiko.webp"
          ringColor="#F4B28B"
          bgColor="#FFF0E5"
        />
        <path
          d="M 1228 1134 Q 1256 1136 1272 1155"
          fill="none"
          stroke="#E76838"
          strokeWidth="2.4"
          strokeLinecap="round"
          markerEnd="url(#callout-arrow)"
        />
        <text x="1170" y="1136" textAnchor="middle" fill="#E76838" fontSize="16" fontWeight="800">
          {c.meat}
        </text>
      </g>

      {/* 10. EAST BRANCH ALLEY: TAMAYA vs RICE CAKE Oh!ZEE + RIVAL BURST + 2F STRING PHONE */}
      <g>
        {/* Tamaya vertical green pill (North of East Alley) */}
        <rect
          x="1352"
          y="715"
          width="86"
          height="268"
          rx="40"
          fill="#FFFFFF"
          stroke="#95CE54"
          strokeWidth="3.4"
          strokeDasharray="9 6"
        />
        <text x="1395" y="790" textAnchor="middle" fill="#8E4C28" fontSize="26" fontWeight="900">
          た
        </text>
        <text x="1395" y="830" textAnchor="middle" fill="#8E4C28" fontSize="26" fontWeight="900">
          ま
        </text>
        <text x="1395" y="870" textAnchor="middle" fill="#8E4C28" fontSize="26" fontWeight="900">
          や
        </text>
        <AvatarMedallion
          id="mamedai"
          cx={1395}
          cy={668}
          r={44}
          src="/images/avatars/mamedai.webp"
          ringColor="#8CC7B5"
          bgColor="#E2F5EE"
        />

        {/* Oojiya / RICE CAKE Oh!ZEE vertical green pill (South of East Alley) */}
        <rect
          x="1352"
          y="1088"
          width="86"
          height="282"
          rx="40"
          fill="#FFFFFF"
          stroke="#95CE54"
          strokeWidth="3.4"
          strokeDasharray="9 6"
        />
        <text
          x="1382"
          y="1225"
          textAnchor="middle"
          fill="#8E4C28"
          fontSize="18"
          fontWeight="900"
          transform="rotate(90 1382 1225)"
        >
          Oh! ZEE
        </text>
        <text
          x="1408"
          y="1225"
          textAnchor="middle"
          fill="#8E4C28"
          fontSize="18"
          fontWeight="900"
          transform="rotate(90 1408 1225)"
        >
          RICE CAKE
        </text>
        <AvatarMedallion
          id="gohei"
          cx={1395}
          cy={1416}
          r={44}
          src="/images/avatars/gohei.webp"
          ringColor="#96CCE0"
          bgColor="#E5F5FB"
        />

        {/* Red 2F Paper-Cup String Phone arcing across the alley */}
        <path
          d="M 1352 885 C 1245 940, 1245 1130, 1352 1185"
          fill="none"
          stroke="#BF3B5E"
          strokeWidth="3.2"
          strokeDasharray="6 5"
          strokeLinecap="round"
        />
        <circle cx="1352" cy="885" r="5.5" fill="#BF3B5E" />
        <circle cx="1352" cy="1185" r="5.5" fill="#BF3B5E" />
        <text
          x="1236"
          y="982"
          textAnchor="middle"
          fill="#BF3B5E"
          fontSize="15"
          fontWeight="800"
        >
          {c.stringPhone}
        </text>

        {/* Official Jagged Orange Starburst: ライバルもち屋 */}
        <polygon
          points={burstPoints}
          fill="#FFFDF7"
          stroke="#E76838"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <text
          x="1395"
          y="1031"
          textAnchor="middle"
          fill="#E76838"
          fontSize="15.5"
          fontWeight="900"
        >
          {c.rival.slice(0, 4)}
        </text>
        <text
          x="1395"
          y="1050"
          textAnchor="middle"
          fill="#E76838"
          fontSize="15.5"
          fontWeight="900"
        >
          {c.rival.slice(4) || "🍡"}
        </text>
      </g>

      {/* Official Dashed Legend Box inside the upper-right Arcade Courtyard */}
      <g transform="translate(1095, 405)">
        <rect
          x="0"
          y="0"
          width="215"
          height="128"
          rx="12"
          fill="#FFFDF9"
          stroke="#D8B898"
          strokeWidth="2.4"
          strokeDasharray="8 6"
        />
        <text x="20" y="30" fill="#8A5A36" fontSize="14.5" fontWeight="900">
          ✦ {c.legendTitle}
        </text>
        <circle cx="32" cy="62" r="13" fill="#FFF0F3" stroke="#FF7B82" strokeWidth="2.2" />
        <circle cx="32" cy="62" r="5" fill="#FF7B82" />
        <text x="54" y="67" fill="#993338" fontSize="14" fontWeight="800">
          {c.legendStamp}
        </text>
        <line
          x1="18"
          y1="98"
          x2="46"
          y2="98"
          stroke="#BF3B5E"
          strokeWidth="3.2"
          strokeDasharray="6 4"
          strokeLinecap="round"
        />
        <text x="54" y="103" fill="#8E4C28" fontSize="14" fontWeight="800">
          {c.legendRoute}
        </text>
      </g>

      {/* Eastward Connection Hint from Arcade to Demachi Bridge / Kamogawa */}
      <g>
        <path
          d="M 1455 462 Q 1498 452 1540 452"
          fill="none"
          stroke="#D99B66"
          strokeWidth="2.8"
          strokeDasharray="7 5"
          markerEnd="url(#callout-arrow)"
        />
        <text
          x="1496"
          y="436"
          textAnchor="middle"
          fill="#8A5A36"
          fontSize="14"
          fontWeight="800"
        >
          {c.toEast}
        </text>
      </g>

      {/* =====================================================================
          3. TOP-RIGHT: SCHEMATIC Y-SHAPED KAMOGAWA DELTA & SHIMOGAMO SHRINE
         ===================================================================== */}
      <g>
        <rect
          x="1555"
          y="85"
          width="775"
          height="815"
          rx="34"
          fill="#F9FEFF"
          stroke="#98D4EC"
          strokeWidth="3"
          strokeDasharray="12 8"
        />
        {/* Zone Title Pill */}
        <rect
          x="1755"
          y="64"
          width="375"
          height="42"
          rx="21"
          fill="#FFFFFF"
          stroke="#72C1E2"
          strokeWidth="2.5"
        />
        <text
          x="1942"
          y="92"
          textAnchor="middle"
          fill="#184070"
          fontSize="21"
          fontWeight="900"
        >
          {c.kamogawaZone}
        </text>

        {/* Tadasu-no-Mori soft pastel forest triangle between the Y forks */}
        <path
          d="M 1735 135 L 2145 135 L 1935 455 Z"
          fill="#EEF9E1"
          stroke="#A8D878"
          strokeWidth="2.5"
          strokeDasharray="8 6"
        />

        {/* Y-Shaped Kamogawa Confluence: Kamo River (left) + Takano River (right) -> Kamogawa */}
        <path
          d="M 1645 125 Q 1765 350 1915 545 M 2225 125 Q 2095 350 1915 545 M 1915 545 L 1900 880"
          fill="none"
          stroke="#D7F2FD"
          strokeWidth="78"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 1645 125 Q 1765 350 1915 545 M 2225 125 Q 2095 350 1915 545 M 1915 545 L 1900 880"
          fill="none"
          stroke="#74C3E5"
          strokeWidth="3.5"
          strokeDasharray="12 8"
          strokeLinecap="round"
        />

        {/* River Name Callouts */}
        <text
          x="1730"
          y="290"
          fill="#2E62A2"
          fontSize="16"
          fontWeight="800"
          transform="rotate(56 1730 290)"
        >
          {c.kamoRiver}
        </text>
        <text
          x="2132"
          y="295"
          fill="#2E62A2"
          fontSize="16"
          fontWeight="800"
          transform="rotate(-56 2132 295)"
        >
          {c.takanoRiver}
        </text>
        <text x="1955" y="845" fill="#2E62A2" fontSize="17" fontWeight="900">
          {c.kamogawaMain}
        </text>

        {/* Shimogamo Shrine Vermilion Torii + Stitched Green Nameplate */}
        <g transform="translate(1940, 185)">
          {/* Minimalist Torii Icon */}
          <path
            d="M -26 -24 Q 0 -30 26 -24 M -22 -16 H 22 M -15 -24 V 6 M 15 -24 V 6"
            fill="none"
            stroke="#E75A4D"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <rect
            x="-105"
            y="14"
            width="210"
            height="42"
            rx="12"
            fill="#FFFFFF"
            stroke="#95CE54"
            strokeWidth="2.8"
            strokeDasharray="8 5"
          />
          <text x="0" y="41" textAnchor="middle" fill="#234712" fontSize="17.5" fontWeight="900">
            {c.shimogamo}
          </text>
        </g>

        {/* Three Schematic Bridges: Demachi Bridge, Kawai Bridge, Kamo Ohashi */}
        {/* Demachi Bridge */}
        <g transform="translate(1770, 410) rotate(-32)">
          <rect
            x="-48"
            y="-14"
            width="96"
            height="28"
            rx="8"
            fill="#FFF6E8"
            stroke="#DE9132"
            strokeWidth="2.8"
          />
        </g>
        <text x="1675" y="405" textAnchor="middle" fill="#8E4C28" fontSize="17" fontWeight="900">
          {c.demachiBridge}
        </text>

        {/* Kawai Bridge */}
        <g transform="translate(2075, 410) rotate(32)">
          <rect
            x="-48"
            y="-14"
            width="96"
            height="28"
            rx="8"
            fill="#FFF6E8"
            stroke="#DE9132"
            strokeWidth="2.8"
          />
        </g>
        <text x="2175" y="405" textAnchor="middle" fill="#8E4C28" fontSize="17" fontWeight="900">
          {c.kawaiBridge}
        </text>

        {/* Kamogawa Delta Turtle Stepping Stones */}
        <g transform="translate(1915, 548)">
          <ellipse cx="-34" cy="-6" rx="10" ry="7" fill="#FFFDF6" stroke="#8A5A36" strokeWidth="2.4" />
          <ellipse cx="-12" cy="2" rx="12" ry="8.5" fill="#FFFDF6" stroke="#8A5A36" strokeWidth="2.4" />
          <ellipse cx="14" cy="-3" rx="12" ry="8.5" fill="#FFFDF6" stroke="#8A5A36" strokeWidth="2.4" />
          <ellipse cx="36" cy="4" rx="10" ry="7" fill="#FFFDF6" stroke="#8A5A36" strokeWidth="2.4" />
          <path
            d="M -95 -36 Q -68 -32 -48 -18"
            fill="none"
            stroke="#E76838"
            strokeWidth="2.2"
            strokeLinecap="round"
            markerEnd="url(#callout-arrow)"
          />
          <text x="-148" y="-42" textAnchor="middle" fill="#E76838" fontSize="16" fontWeight="800">
            {c.steppingStones}
          </text>
        </g>

        {/* Kamo Ohashi (South of Delta) */}
        <rect
          x="1842"
          y="742"
          width="126"
          height="32"
          rx="10"
          fill="#FFF6E8"
          stroke="#DE9132"
          strokeWidth="2.8"
        />
        <text x="1768" y="764" textAnchor="middle" fill="#8E4C28" fontSize="17" fontWeight="900">
          {c.kamoOhashi}
        </text>

        {/* Keihan Demachiyanagi Station */}
        <rect
          x="2092"
          y="608"
          width="216"
          height="58"
          rx="16"
          fill="#FFFFFF"
          stroke="#6AB46A"
          strokeWidth="3"
          strokeDasharray="8 5"
        />
        <text x="2206" y="643" textAnchor="middle" fill="#234712" fontSize="17.5" fontWeight="900">
          {c.demachiyanagi}
        </text>
      </g>

      {/* =====================================================================
          4. SCHEMATIC KEIHAN MAIN LINE + FUSHIMI CANAL & USAGIYAMA HIGH SCHOOL
         ===================================================================== */}

      {/* Keihan Railway Schematic Track connecting Demachiyanagi -> Fujinomori */}
      <g>
        <path
          d="M 2225 668 C 2235 845, 1665 865, 1650 1045"
          fill="none"
          stroke="#75B867"
          strokeWidth="9"
          opacity="0.20"
          strokeLinecap="round"
        />
        <path
          d="M 2225 668 C 2235 845, 1665 865, 1650 1045"
          fill="none"
          stroke="#5BA450"
          strokeWidth="3.8"
          strokeDasharray="12 8"
          strokeLinecap="round"
        />
        <rect
          x="1810"
          y="910"
          width="268"
          height="32"
          rx="16"
          fill="#EEF9E1"
          stroke="#75B867"
          strokeWidth="2"
        />
        <text x="1944" y="931" textAnchor="middle" fill="#234712" fontSize="14.5" fontWeight="800">
          {c.keihanLine}
        </text>
      </g>

      {/* Bottom-Right Stitched Card: Biwako Canal & Usagiyama High School */}
      <g>
        <rect
          x="1555"
          y="968"
          width="775"
          height="542"
          rx="34"
          fill="#FFFDF6"
          stroke="#E5B97E"
          strokeWidth="3"
          strokeDasharray="12 8"
        />

        {/* Biwako Canal Schematic Waterway */}
        <path
          d="M 1745 1015 L 1745 1485"
          fill="none"
          stroke="#D7F2FD"
          strokeWidth="56"
          strokeLinecap="round"
        />
        <path
          d="M 1745 1015 L 1745 1485"
          fill="none"
          stroke="#74C3E5"
          strokeWidth="3.2"
          strokeDasharray="10 7"
          strokeLinecap="round"
        />
        <text
          x="1700"
          y="1275"
          fill="#2E62A2"
          fontSize="15.5"
          fontWeight="800"
          transform="rotate(-90 1700 1275)"
        >
          {c.biwakoCanal}
        </text>

        {/* Fujinomori Station pill */}
        <rect
          x="1578"
          y="1040"
          width="136"
          height="36"
          rx="12"
          fill="#EEF9E1"
          stroke="#6AB46A"
          strokeWidth="2"
        />
        <text x="1646" y="1063" textAnchor="middle" fill="#234712" fontSize="14.5" fontWeight="900">
          {c.fujinomori}
        </text>

        {/* Shidan Bridge (North Canal Bridge) */}
        <rect
          x="1692"
          y="1140"
          width="106"
          height="30"
          rx="9"
          fill="#FFF6E8"
          stroke="#DE9132"
          strokeWidth="2.6"
        />
        <text x="1845" y="1161" textAnchor="middle" fill="#8E4C28" fontSize="17" fontWeight="900">
          {c.shidanBridge}
        </text>

        {/* Kitoro Bridge (South Canal Bridge) */}
        <rect
          x="1692"
          y="1370"
          width="106"
          height="30"
          rx="9"
          fill="#FFF6E8"
          stroke="#DE9132"
          strokeWidth="2.6"
        />
        <text x="1848" y="1391" textAnchor="middle" fill="#8E4C28" fontSize="17" fontWeight="900">
          {c.kitoroBridge}
        </text>

        {/* Usagiyama High School Stitched Card + Schoolmates Medallions */}
        <rect
          x="1932"
          y="1095"
          width="362"
          height="285"
          rx="26"
          fill="#FFFFFF"
          stroke="#95CE54"
          strokeWidth="3.4"
          strokeDasharray="10 6"
        />
        {/* Minimalist Sage Roof + Terracotta Clock Pediment Emblem */}
        <path
          d="M 2045 1160 L 2113 1124 L 2181 1160 Z"
          fill="#CBEAD8"
          stroke="#59A883"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <circle cx="2113" cy="1147" r="6" fill="#FFFFFF" stroke="#59A883" strokeWidth="2" />
        <text
          x="2113"
          y="1202"
          textAnchor="middle"
          fill="#993338"
          fontSize="25"
          fontWeight="900"
        >
          {c.highSchool}
        </text>
        <text
          x="2113"
          y="1229"
          textAnchor="middle"
          fill="#8A5A36"
          fontSize="14.5"
          fontWeight="700"
        >
          {c.highSchoolSub}
        </text>

        {/* School Friends Trio Medallions (Midori, Kanna, Shiori) */}
        <AvatarMedallion
          id="midori"
          cx={2028}
          cy={1330}
          r={34}
          src="/images/avatars/midori.webp"
          ringColor="#95CE54"
          bgColor="#EEF9DF"
        />
        <AvatarMedallion
          id="kanna"
          cx={2113}
          cy={1330}
          r={34}
          src="/images/avatars/kanna.webp"
          ringColor="#6AC6D8"
          bgColor="#E5F8FB"
        />
        <AvatarMedallion
          id="shiori"
          cx={2198}
          cy={1330}
          r={34}
          src="/images/avatars/shiori.webp"
          ringColor="#8BA7D8"
          bgColor="#EBF0FA"
        />

        {/* Zone Footer Title */}
        <text
          x="2113"
          y="1468"
          textAnchor="middle"
          fill="#8E4C28"
          fontSize="21"
          fontWeight="900"
        >
          {c.schoolZone}
        </text>
      </g>
    </svg>
  );
}
