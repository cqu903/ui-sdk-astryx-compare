# ui-sdk-astryx-compare · ui-sdk × Astryx 组件库选型评估

在同一个 Next.js 应用里，用同一套品牌视觉把两个候选 React 组件库的组件画廊镜像并排呈现，用于对照**品牌还原成本、API 哲学、agent 集成方式**，为管理系统的组件库选型提供可运行、可对照的依据。

| | ui-sdk | Astryx |
|---|---|---|
| 维护方 | Vercel Labs | Meta |
| 形态 | 无样式可组合原语（Root / Part），行为在框架无关的 `@ui-sdk/core`，默认外观由 `web.css` + `--ui-*` 变量驱动 | 带样式单体组件（StyleX），props 即用，主题经 `defineTheme()` 覆盖 token |
| 本仓版本 | `@ui-sdk/react` / `core` 0.1.0-beta.17 | `@astryxdesign/core` / `theme-neutral` / `cli` 0.7.19（精确 pin） |
| License | Apache-2.0 | MIT |
| GitHub | <https://github.com/vercel-labs/ui> | <https://github.com/meta/astryx> |
| 主页 / 文档 | <https://ui-sdk.dev> | <https://github.com/meta/astryx#readme> |

两侧共用唯一品牌事实源 `shared/brand.css`（X Wallet 月报视觉规范），各自映射：ui-sdk 侧经 `app/globals.css` 的 `--ui-*` 映射层，Astryx 侧经 `app/astryx/x-wallet-theme.ts` 的主题 token 覆盖。顶栏可在两侧之间切换。

## 启动

环境：Node.js ≥ 20.9（Next 16 要求）、npm。

```bash
npm install
npm run dev
```

打开 <http://localhost:3000>（端口被占时以终端打印的为准）。

其他脚本：

| 命令 | 说明 |
|---|---|
| `npm run build` / `npm start` | 生产构建 / 启动生产服务 |
| `npm test` / `npm run test:watch` | vitest（jsdom），覆盖 ui-sdk 画廊的 agent 操作、键盘、Dialog、Data Table |
| `npm run lint` | eslint |

注意：根布局用 `next/font/google` 加载 Funnel Display 与 JetBrains Mono，首次启动需要能访问 Google Fonts（网络受限时请配置代理）。

## 评估页面

| 框架 | 地址 | 源码 |
|---|---|---|
| ui-sdk | <http://localhost:3000/> | `app/(ui-sdk)/page.tsx` |
| Astryx | <http://localhost:3000/astryx> | `app/astryx/page.tsx` |

两页按同样的 6 组 / 24 个组件包镜像组织，并各带一个 Data Table 样例。ui-sdk 页是品牌活基准（先有），Astryx 页是复刻。

## 目录结构

```
app/
  layout.tsx            根布局：next/font 字体 + 库切换顶栏
  globals.css           ui-sdk 侧：Tailwind + @ui-sdk/core/web.css + --ui-* 映射层
  (ui-sdk)/             ui-sdk 画廊（路由组，URL 为 /）
    page.tsx
    agent.ts            createAgent() 运行时桥
  astryx/               Astryx 画廊（URL 为 /astryx）
    page.tsx
    x-wallet-theme.ts   主题源：defineTheme()，extends neutralTheme
    x-wallet-report.*   `astryx theme build` 产物（勿手改）
shared/brand.css        品牌唯一事实源
research/               评估笔记与截图
test/                   vitest 测试
theme.template.ts       Astryx 主题模板（CLI 生成）
AGENTS.md / GEMINI.md   agent 协作指引（含 Astryx CLI 写入的 ASTRYX 块）
```

修改 Astryx 主题源后重新构建：

```bash
npx astryx theme build app/astryx/x-wallet-theme.ts
```

## 评估笔记

- [`research/astryx-eval.md`](research/astryx-eval.md) — Astryx 品牌还原轮：ui-sdk → Astryx 组件映射表（21 直接对应 + 1 改名 + 2 gap）、品牌还原细节、API 哲学差异、踩坑记录、下一轮验证项。
- [`research/ui-sdk-maintenance-and-beta-changes.md`](research/ui-sdk-maintenance-and-beta-changes.md) — ui-sdk 维护方考证与 beta.17 → beta.23 变化。
- [`research/screenshots/`](research/screenshots/) — 两侧终版截图。

## 技术栈

Next.js 16.4.6 · React 19.3.0 · Tailwind CSS 4 · StyleX 0.19.0 · vitest 5 · TypeScript 5
