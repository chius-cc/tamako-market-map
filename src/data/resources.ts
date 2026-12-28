import type { Locale } from "../types/tamako";

export interface LocalizedString {
  zh: string;
  en: string;
  ja: string;
}

export interface ResourceItem {
  title: LocalizedString;
  description: LocalizedString;
  url: string;
  tag?: string;
}

export interface ResourceCategory {
  id: "official" | "pilgrimage" | "wiki" | "music-craft";
  title: LocalizedString;
  accent: string;
  accentInk: string;
  items: ResourceItem[];
}

export const TAMAKO_EXTERNAL_LINKS = {
  repoUrl: "https://github.com/chius-cc/tamako-market-map",
  awesomeRepo: "https://github.com/chius-cc/awesome-tamako-market",
  officialTv: "https://tamakomarket.com/",
  officialMovie: "https://tamakolovestory.com/",
} as const;

export function pickLocalized(text: LocalizedString, locale: Locale): string {
  return text[locale];
}

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  {
    id: "official",
    title: {
      zh: "官方入口",
      en: "Official",
      ja: "公式",
    },
    accent: "#ffcdc6",
    accentInk: "#993338",
    items: [
      {
        title: {
          zh: "TV 动画官方网站",
          en: "Tamako Market Official Site",
          ja: "TVアニメ『たまこまーけっと』公式サイト",
        },
        description: {
          zh: "剧情简介、兔山商店街地图、制作日志与 Web 广播",
          en: "Story, Usagiyama arcade map, production diary & web radio",
          ja: "ストーリー、うさぎ山商店街マップ、制作日誌＆Webラジオ",
        },
        url: "https://tamakomarket.com/",
        tag: "JA",
      },
      {
        title: {
          zh: "剧场版《玉子爱情故事》官网",
          en: "Tamako Love Story Official Site",
          ja: "映画『たまこラブストーリー』公式サイト",
        },
        description: {
          zh: "剧场版情报、山田尚子专访、CD 与公式书籍目录",
          en: "Film info, director interview, CDs, books & Blu-ray lineup",
          ja: "作品紹介、山田尚子監督インタビュー、CD・書籍・BD情報",
        },
        url: "https://tamakolovestory.com/",
        tag: "JA",
      },
      {
        title: {
          zh: "10 周年纪念特设网站",
          en: "10th Anniversary Special Site",
          ja: "10周年記念特設サイト",
        },
        description: {
          zh: "10 周年重映、堀口悠纪子新绘图与 Music Party 活动",
          en: "10th-anniversary screenings, new key visual & Music Party",
          ja: "記念上映、堀口悠紀子描き下ろし＆TAMAKO Music Party",
        },
        url: "https://tamakomarket.com/10th-event/",
        tag: "10th",
      },
      {
        title: {
          zh: "京都动画官方作品页",
          en: "Kyoto Animation Works Page",
          ja: "京都アニメーション 作品紹介",
        },
        description: {
          zh: "官方主创阵容、声优表与系列作品档案",
          en: "Official staff credits, cast list & studio catalog entry",
          ja: "公式スタッフ・キャスト情報とシリーズアーカイブ",
        },
        url: "https://www.kyotoanimation.co.jp/works/tamako/",
        tag: "KyoAni",
      },
    ],
  },
  {
    id: "pilgrimage",
    title: {
      zh: "圣地巡礼",
      en: "Pilgrimage",
      ja: "聖地巡礼",
    },
    accent: "#b8efe6",
    accentInk: "#13463f",
    items: [
      {
        title: {
          zh: "出町桝形商店街专页",
          en: "Demachi Masugata Arcade",
          ja: "出町桝形商店街 特設ページ",
        },
        description: {
          zh: "兔山商店街原型官方网站，附洲崎绫特别访谈",
          en: "Official portal of the real-life arcade model with Aya Suzaki interview",
          ja: "うさぎ山商店街モデルの公式サイト・洲崎綾インタビュー掲載",
        },
        url: "https://masugata.demachi.jp/tamakomarket/",
        tag: "Kyoto",
      },
      {
        title: {
          zh: "AniTabi 京都巡礼地图",
          en: "AniTabi Kyoto Pilgrimage Map",
          ja: "アニメ聖地巡礼マップ (AniTabi)",
        },
        description: {
          zh: "标注出町桝形商店街、鸭川跳乌龟、下鸭神社与藤森站",
          en: "Interactive Kyoto map pinning Masugata Arcade, Kamo Delta & shrines",
          ja: "桝形商店街・鴨川デルタ・下鴨神社・藤森駅を地図上で確認",
        },
        url: "https://anitabi.jp/works/102",
        tag: "Map",
      },
      {
        title: {
          zh: "出町座（商店街独立影院）",
          en: "Demachiza Independent Cinema",
          ja: "出町座（商店街の映画館）",
        },
        description: {
          zh: "位于出町桝形商店街内，多次举办《玉子》周年特别放映",
          en: "Local cinema inside Masugata Arcade hosting anniversary screenings",
          ja: "出町桝形商店街内の映画館・10周年記念上映を開催",
        },
        url: "https://demachiza.com/movies/13404",
        tag: "Cinema",
      },
      {
        title: {
          zh: "Seichi Nabi 京都步行巡礼导览",
          en: "Seichi Nabi Walking Guide",
          ja: "聖地なび 京都巡礼ガイド",
        },
        description: {
          zh: "覆盖 TV 版与剧场版主要舞台的图文步行路线指南",
          en: "Illustrated walking route covering key TV & film Kyoto spots",
          ja: "TV版・劇場版の主要舞台をめぐる写真付き散策ガイド",
        },
        url: "https://seichinabi.themedia.jp/posts/49674295",
        tag: "Guide",
      },
    ],
  },
  {
    id: "wiki",
    title: {
      zh: "资料 & Wiki",
      en: "Database & Wiki",
      ja: "資料・Wiki",
    },
    accent: "#fae3b8",
    accentInk: "#5c2226",
    items: [
      {
        title: {
          zh: "维基百科：玉子市场",
          en: "Wikipedia: Tamako Market",
          ja: "Wikipedia：たまこまーけっと",
        },
        description: {
          zh: "制作沿革、职员表、分集列表与衍生出版物索引",
          en: "Production history, staff list, episode guide & publications",
          ja: "制作背景、スタッフ一覧、各話リストと関連メディア",
        },
        url: "https://zh.wikipedia.org/zh-cn/%E7%8E%89%E5%AD%90%E5%B8%82%E5%A0%B4",
        tag: "Wiki",
      },
      {
        title: {
          zh: "萌娘百科：玉子市场",
          en: "Moegirlpedia: Tamako Market",
          ja: "萌娘百科：たまこまーけっと",
        },
        description: {
          zh: "角色档案、商店街店铺设定与名台词整理",
          en: "Detailed character profiles, arcade shop lore & trivia (ZH)",
          ja: "キャラクター設定・商店街の店舗解説・名言まとめ（中国語）",
        },
        url: "https://zh.moegirl.org.cn/%E7%8E%89%E5%AD%90%E5%B8%82%E5%9C%BA",
        tag: "ZH",
      },
      {
        title: {
          zh: "Bangumi 番组计划",
          en: "Bangumi Episode & Staff DB",
          ja: "Bangumi 作品データベース",
        },
        description: {
          zh: "TV 全 12 话单集分镜/演出表与观众讨论",
          en: "Episode-by-episode storyboard/direction credits & reviews",
          ja: "各話絵コンテ・演出クレジットと視聴者レビュー",
        },
        url: "https://bgm.tv/subject/55113",
        tag: "DB",
      },
      {
        title: {
          zh: "Tamako Market Wiki",
          en: "Tamako Market Wiki (Fandom)",
          ja: "Tamako Market Wiki (英語)",
        },
        description: {
          zh: "英文粉丝百科，涵盖角色、兔山店铺、分集与曲目",
          en: "English fan wiki covering characters, shops, episodes & songs",
          ja: "登場人物・商店街のお店・各話・楽曲をまとめた英語Wiki",
        },
        url: "https://tamakomarket.fandom.com/wiki/Tamako_Market_Wiki",
        tag: "EN",
      },
    ],
  },
  {
    id: "music-craft",
    title: {
      zh: "音乐与制作",
      en: "Music & Craft",
      ja: "音楽・制作",
    },
    accent: "#ccecff",
    accentInk: "#083b5c",
    items: [
      {
        title: {
          zh: "VGMdb 系列唱片总页",
          en: "VGMdb Discography",
          ja: "VGMdb ディスコグラフィ",
        },
        description: {
          zh: "片冈知子配乐、主题曲与剧中唱片集完整索引",
          en: "Complete discography of Tomoko Kataoka OSTs & character CDs",
          ja: "片岡知子によるサントラ・主題歌・劇中歌CDの完全索引",
        },
        url: "https://vgmdb.net/product/2575",
        tag: "OST",
      },
      {
        title: {
          zh: "TV 原声集《Snappy Music Around of Tamako》",
          en: "Snappy Music Around of Tamako",
          ja: "TVサントラ『Snappy Music Around of Tamako』",
        },
        description: {
          zh: "片冈知子与 Manual of Errors 创作的 54 首双碟原声（Spotify）",
          en: "54-track 2-disc TV soundtrack by Tomoko Kataoka on Spotify",
          ja: "片岡知子＆Manual of Errorsによる全54曲サントラ（Spotify）",
        },
        url: "https://open.spotify.com/album/6BNX3edpZZPNVBYJaFYm2X",
        tag: "Spotify",
      },
      {
        title: {
          zh: "Sakugabooru 作画切片库",
          en: "Sakugabooru Animation Clips",
          ja: "Sakugabooru 作画クリップ集",
        },
        description: {
          zh: "按原画师索引的《玉子市场》与剧场版名场面作画库",
          en: "Key-animator indexed sakuga cuts from TV & Love Story",
          ja: "原画スタッフ別に探せるTV版・劇場版の名作画クリップ",
        },
        url: "https://www.sakugabooru.com/post?tags=tamako_market",
        tag: "Sakuga",
      },
      {
        title: {
          zh: "山田尚子监督专访（Sakuga Blog）",
          en: "Naoko Yamada Interview (Sakuga Blog)",
          ja: "山田尚子監督インタビュー（英訳）",
        },
        description: {
          zh: "《TAMAKO MEMORY'S NOTE》核心主创长访谈，谈镜头与叙事",
          en: "In-depth TAMAKO MEMORY'S NOTE interview on framing & storytelling",
          ja: "公式ガイド『MEMORY'S NOTE』より演出と物語設計を語るロングインタビュー",
        },
        url: "https://blog.sakugabooru.com/2016/11/21/tamako-memorys-note-interview-naoko-yamada/",
        tag: "Essay",
      },
    ],
  },
];
