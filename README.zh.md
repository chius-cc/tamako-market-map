<div align="right"><a href="./README.md">English</a> | 简体中文</div>

<div align="center">

<img src="./public/favicon.svg" width="56" height="56" alt="兔山剧情绘卷">

# 兔山剧情绘卷 · Tamako Story Map

《玉子市场》（*Tamako Market*，京都动画 2013）与剧场版《玉子爱情故事》（*Tamako Love Story*，2014）2.5D 手绘交互式剧情地图。

[![Deploy](https://github.com/chius-cc/tamako-market-map/actions/workflows/deploy.yml/badge.svg)](https://github.com/chius-cc/tamako-market-map/actions/workflows/deploy.yml)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-f38020?logo=cloudflare&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)

[在线体验](https://map.tamako.chius.dev) · [剧场版动线](https://map.tamako.chius.dev/?ep=movie) · [玉子 × 饼藏同框](https://map.tamako.chius.dev/?char=tamako,mochizou&match=and) · [问题反馈](https://github.com/chius-cc/tamako-market-map/issues) · [Awesome Tamako Market](https://github.com/chius-cc/awesome-tamako-market)

</div>

> “人人都爱着某个温柔的人。”
>
> 25 处手绘舞台 · 43 幕剧情名场面 · 22 位登场人物 · TV 全 12 话 + 剧场版 + 短篇 · 中文 / EN / 日本語

**兔山剧情绘卷（Tamako Story Map）** 将兔山商店街的烟火日常与京都各处舞台浓缩绘制于同一幅 2.5D 水彩手账绘卷之中——无需切出地图或打开遮屏抽屉，直接通过人物头像与集数时间轴探索全部剧情动线。

在线访问：**https://map.tamako.chius.dev**

![2.5D 手绘箱庭世界地图](./docs/screenshot-map.webp)

![剧场版《玉子爱情故事》全动线](./docs/screenshot-route.webp)

## 功能亮点

- **2.5D 全手绘水彩箱庭绘卷**：在 `2400×1600` 无字暖纸水彩底图上，中央 C 位夸张呈现 **兔山商店街**（入口双兔月拱门、`うさ湯` 钱汤、6 家主街名店、中央鲭鱼十字路以及 `たまや` ↔ `大路屋` 二楼对窗纸杯电话），四周自然衔接 **下鸭神社**、**鸭川跳石**、**京阪绿电车与琵琶湖疏水**、**红砖兔山高校**、**JR 京都站新干线月台**，左侧附 **南国之岛** 与 **夏夜烟火海滩** 两枚和纸明信片。
- **智能拍立得叠卡 & 分镜针脚动线**：总览时每座舞台保持精巧相纸叠卡，充分保留手绘建筑细节；点击舞台、放大视角或应用筛选后，各幕剧照钉原位错落展开，并在聚焦单话或精选幕次时自动用 `#1 → #2 → #3` 珊瑚红虚线串起剧情先后动线。
- **边缘双轴即时筛选坞（零遮挡）**：
  - **上方人物头像栏**：默认一点即切 10 位核心角色，点击 `+ 街坊` 可在原位浮层查看全部 **22 位** 人物与德拉吐槽；开启 **`同框 +`**（`AND` 交集）即可筛选「玉子 × 饼藏」等多人对手戏。
  - **底部集数胶片轴**：`全部 | 01–12 | 剧场版 | 短篇` 一键切换并自动将镜头飞跃框选至该集舞台，悬停预览剧照，并支持 `← 上一幕 / 下一幕 →` 顺次巡游。
- **原位拍立得剧情气泡卡**：点击任意剧照钉，镜头平滑让位并在对应建筑旁弹出手账气泡卡，展示可点击放大预览的 16:9 动画剧照、原句台词与译文、剧情梗概、可继续追筛的角色头像，以及底部一行克制的京都现实取景地注脚与 Google 地图直达链接。
- **中 / EN / 日三语与跨语种搜索**：右上角一键切换简体中文、English 与日本語，支持 URL 参数直达分享；按 `/` 键可随时用任意语言关键词检索台词、店铺或名场面。

## 在线直达

| 视图 / 筛选 | URL | 说明 |
| --- | --- | --- |
| 全域绘卷总览 | [`/`](https://map.tamako.chius.dev/) | 浏览全 25 处手绘舞台与 43 幕动画名场面 |
| 剧场版《玉子爱情故事》 | [`/?ep=movie`](https://map.tamako.chius.dev/?ep=movie) | 按时间线串联从兔山高校、鸭川跳石告白到 JR 京都站终幕的 7 幕动线 |
| 人物同框筛选（AND） | [`/?char=tamako,mochizou&match=and`](https://map.tamako.chius.dev/?char=tamako,mochizou&match=and) | 仅查看北白川玉子与大路饼藏共同登场的 16 幕对手戏 |
| 鸭川与神社片区 | [`/?zone=kamogawa`](https://map.tamako.chius.dev/?zone=kamogawa) | 直接聚焦出町桥、鸭川三角洲跳石与下鸭神社 |
| 日本語界面 | [`/?lang=ja`](https://map.tamako.chius.dev/?lang=ja) | 切换全站 UI、剧情与圣地注脚为日语 |

## 本地开发与部署

需要 Node.js 24+ 与 pnpm 10+。

```bash
pnpm install
pnpm dev             # 通过 Cloudflare cf CLI 启动本地开发服务
pnpm typecheck       # 执行严格 TypeScript 类型检查
pnpm test            # 运行 Vitest 数据完整性、筛选与三语测试
pnpm build           # 类型检查并构建生产静态资源
pnpm deploy:dry-run  # 预演 Cloudflare Workers Static Assets 上传
```

推送至 `main` 分支会自动触发 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)，在 GitHub Actions 中自动完成类型检查、单元测试、构建并部署至 `map.tamako.chius.dev`（需在仓库配置 `CLOUDFLARE_API_TOKEN` 与 `CLOUDFLARE_ACCOUNT_ID` 两个 Secrets）。所需 Cloudflare 资源说明见 [`docs/cloudflare-resources.md`](docs/cloudflare-resources.md)。

## 参考与致谢

- **精选资料清单**：[`chius-cc/awesome-tamako-market`](https://github.com/chius-cc/awesome-tamako-market)。
- **官方与现实资料**：[《玉子市场》动画官网](https://tamakomarket.com/)、[《玉子爱情故事》电影官网](https://tamakolovestory.com/)、[出町桝形商店街十周年专题](https://masugata.demachi.jp/tamakomarket/)。
- **视觉设计参考**：融合 2013 年电视动画官网与 2023–2024 年十周年特设站的糯米暖纸、豆沙棕红字墨与和果子色盘。

## 版权说明

本项目为非官方粉丝创作的交互式剧情地图展示作品。原作《玉子市场》《玉子爱情故事》剧照、角色设定及相关版权均归 **©京都アニメーション／うさぎ山商店街** 所有。

---

<div align="center">
  <sub>Crafted with ❤️ by <a href="https://chius.cc">Chius</a> · Powered by Cloudflare & GitHub</sub>
</div>
