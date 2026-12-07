import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral";

// X Wallet 月报品牌主题（评估用）：所有值锚定 shared/brand.css，与 ui-sdk 侧同源。
// 字体家族经 tokens 引用 brand.css 的字体栈；--font-funnel / --font-data
// 由根布局的 next/font 注入，主题自身不加载字体文件。
// 品牌为纯扁平（无阴影）、仅浅色模式。
export const xWalletTheme = defineTheme({
  name: "x-wallet-report",
  extends: neutralTheme,

  typography: {
    // 品牌控件字号 14px（--ui-font-size: 0.875rem）；页面散文 15px 由
    // globals.css 的自有 class 负责，不经 astryx 渲染。
    // 字体走 next/font 注入的 CSS 变量（官方配方：family: 'var(--font-xxx)'），
    // 变量值即 brand.css 里的完整字体栈。
    scale: { base: 14, ratio: 1.2 },
    body: { family: "var(--font-sans-stack)" },
    heading: { family: "var(--font-display-stack)", weight: "semibold" },
    code: {
      family: "var(--font-data)",
      fallbacks: "ui-monospace, 'SF Mono', Menlo, monospace",
    },
  },

  // 品牌 --ui-radius: 0.5rem
  radius: { base: 8, multiplier: 1 },

  tokens: {
    // 颜色只表达角色：结构、焦点、序列
    "--color-accent": "#7424f5",
    "--color-on-accent": "#ffffff",
    "--color-background-body": "#ffffff",
    "--color-background-surface": "#f7f8fc",
    "--color-background-card": "#ffffff",
    "--color-background-muted": "#f7f8fc",
    "--color-text-primary": "#1a1a2e",
    "--color-text-secondary": "#6e6e80",
    "--color-border": "#e8e8ee",
    // 品牌输入描边用 --seq-2（--ui-input），不是 --line
    "--color-border-control": "#8a8a9b",
    "--color-overlay": "rgb(26 26 46 / 0.32)",
    // 进度/滑块轨道取 --line（同 ui-sdk 侧的对比度决策）
    "--color-track": "#e8e8ee",
    "--color-error": "#b42318",
    "--focus-outline-color": "#7424f5",

    // 纯扁平：三级阴影全部抹平
    "--shadow-low": "none",
    "--shadow-med": "none",
    "--shadow-high": "none",
  },

  // 品牌交互规则（同 ui-sdk 侧 globals.css）：
  // - 白字压在主色上，hover 压深到 #5a1cbf 保住 4.5:1
  // - 选中 Segmented 段 = 紫色填充 + 白字
  // - 选中 Tab = ink 字 + 紫色底边
  components: {
    button: {
      "variant:primary": {
        ":hover": { backgroundColor: "#5a1cbf" },
      },
    },
    // 文本/数字输入的文字离边框太近（neutral 默认 4px 8px），
    // 对齐 ui-sdk 基线的 10px 水平 padding
    "text-input": {
      base: { padding: "4px 10px" },
    },
    "number-input": {
      base: { padding: "4px 10px" },
    },
    "text-area-control": {
      base: { padding: "10px 12px" },
    },
    "segmented-control-item": {
      selected: {
        backgroundColor: "var(--color-accent)",
        color: "#ffffff",
      },
    },
    tab: {
      selected: {
        color: "var(--color-text-primary)",
      },
    },
    "tab-indicator": {
      selected: {
        backgroundColor: "var(--color-accent)",
      },
    },
  },
});
