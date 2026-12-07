# Astryx 选型评估 · 品牌还原轮（第一轮）

日期：2026-12-07 · 评估人：roy + Claude Code
环境：`@astryxdesign/core` / `theme-neutral` / `cli` **0.7.19**（精确 pin）、`@stylexjs/stylex` 0.19.0、Next 16.4.6、React 19.3.0
方法：同一 Next 应用内双画廊镜像对照（`/` = ui-sdk 基线，`/astryx` = Astryx 复刻），品牌同为 X Wallet 月报视觉规范，唯一事实源 `shared/brand.css`。
产物：`app/(ui-sdk)/`、`app/astryx/`（含 `x-wallet-theme.ts` 主题源 + `theme build` 产物）、顶栏库切换、截图见 `research/screenshots/`。

## 结论（本轮）

**品牌还原可行且成本低。** Astryx 的消费侧不写 StyleX：主题 = `defineTheme()` 里的 token 覆盖（官方对 next/font 有现成配方），一条 `theme build` 产出作用域 CSS + JS 模块。24 个 ui-sdk 包中 21 个有直接对应，2 个真 gap（Meter、PasswordInput），1 个改名原语（Accordion→Collapsible）。视觉对照逐组成立，品牌规则（紫色 accent、扁平无阴影、ink/surface/line、Funnel Display 标题、选中态紫底白字）全部落地。控制台零报错，ui-sdk 基线侧零污染。

**但 API 哲学与 ui-sdk 相反**，这是选型的核心分野，见下文。

## 组件映射表（核心章节）

| ui-sdk (24 包) | Astryx 0.7.19 | 备注 |
|---|---|---|
| Button | Button | variant 对应：solid→primary、default→secondary；异步 pending→`clickAction` |
| Avatar (+Image/Fallback) | Avatar | `src` 失败自动回落 `name` 首字母；另有 AvatarGroup/StatusDot |
| Separator | **Divider** | 改名 |
| Field (+Label/Description/Error) | TextInput 等自带 / Field（裸控件用） | Astryx 把 label/description/status 做进组件 props |
| Input | **TextInput** | 改名 |
| Textarea | **TextArea** | 改名 |
| FieldError（match 驱动校验） | `status: {type, message}` | 无 match 声明式校验，受控自判 |
| NumberInput | NumberInput | `hasNumberSteppers` 显式开启 ± |
| PasswordInput | ✗ **gap** | TextInput 支持 `type="password"` 但无显示/切换控件 |
| Select | **Selector** | 键盘 typeahead 内建；`hasSearch` 加搜索框 |
| SegmentedControl (+Indicator/Item) | SegmentedControl + Item | 选中态样式需主题组件覆盖 |
| Checkbox (+Indicator) | **CheckboxInput** | 值含 `'indeterminate'`；组用 CheckboxList |
| RadioGroup / Radio | **RadioList / RadioListItem** | 改名 |
| Switch (+Thumb) | Switch | |
| Slider (+Track/Thumb/Value) | Slider | `valueDisplay="text"` 行内数值；方向键/触摸内建 |
| Progress (+Track/Indicator) | **ProgressBar** | `isIndeterminate` 不确定态；另有语义 variant |
| Meter | ✗ **gap** | 最近的是 ProgressBar，语义不同（任务进度 ≠ 区间读数） |
| Tooltip | Tooltip | children=触发器、content=prop；另有 HoverCard/InfoTip |
| Toast (+Region) | Toast + `useToast()` | **只有 info/error 两型，无 success**；无 Provider 需求 |
| Dialog (+Backdrop/Content/Title…) | Dialog + DialogHeader | 受控开关；`purpose` 控制关闭行为（required/form/info） |
| AlertDialog | AlertDialog | title/description/actionLabel 一体；APG 完整 |
| Popover (+Content/Title…) | Popover | content 是 prop；触发器是 children |
| Menu | **DropdownMenu** | items 数据驱动（`{id, label, onClick}`）或复合子组件 |
| Tabs (+TabsPanel) | TabList + Tab | **导航型，无面板组件**——面板自己挂（hidden 保挂载） |
| Accordion | **Collapsible + CollapsibleGroup** | `type="single"` 即手风琴；触发器是 prop |
| （新增）Data Table | **Table 全家族** ✓ | 自带插件：useTableSortable / Selection / Pagination / Virtualization / Tree / Filtering |

映射结果：**21 直接 + 1 改名原语 + 2 gap**；Astryx 另有 150+ 画廊未覆盖的组件（Chat、CommandPalette、TopNav/SideNav、Calendar、Stepper 等），对管理系统是潜在盈余。

## 品牌还原细节

- 主题源：`app/astryx/x-wallet-theme.ts`，`extends: neutralTheme`；typography 走官方 next/font 配方（`family: "var(--font-sans-stack)"` 等，指向 `shared/brand.css` 字体栈）。
- token 覆盖 201 项构建产出：accent #7424f5、on-accent #fff、body/surface/card/muted 背景、text-primary/secondary（ink/muted）、border（line）、border-control（seq-2）、overlay、track（line）、error（danger）、focus outline、三级阴影全 `none`（扁平）、radius base 8px、正文 15px。
- 需要组件级覆盖的品牌规则共 7 条：Button primary hover 压深 #5a1cbf（4.5:1）、SegmentedControlItem 选中紫底白字、Tab 选中 ink 字 + tab-indicator 紫底、以及控件密度对齐——neutral 默认输入盒 padding 4px 8px（Selector 却是 12px），比基线（10px/14px）紧，已覆盖 text-input/number-input 为 `4px 10px`、text-area-control 为 `10px 12px`，并把 typography scale base 15→14 对齐品牌 `--ui-font-size: 0.875rem`。NumberInput 的右侧 padding 被组件内部同心几何自动保持 0（± 按钮贴边），覆盖无需特判。其余选中态（Checkbox/Radio/Switch/Slider/Progress）跟 accent 自动到位。
- 深色模式：品牌仅浅色，`<Theme mode="light">` 固定。

## API 哲学差异（选型关键）

| | ui-sdk | Astryx |
|---|---|---|
| 组件形态 | 无样式可组合原语（Root/Part），行为层可自拼 | 带样式单体组件，props 即用 |
| 受控性 | defaultValue / value 两便 | **几乎全部受控**（value + onChange 必填） |
| 标签 | Label part 组合 + aria-label | `label` 必填 prop（无障碍默认内建） |
| agent 集成 | `createAgent()` 运行时桥 + agent.act 快照/操作（本地已验证） | CLI/MCP 文档面为 agent 设计（`init` 写 AGENTS.md 指引、`--dense` 输出）；**运行时 agent 桥未见对应物** |
| 无对应时 | 从 @ui-sdk/core 行为自建（本轮 Data Table 即演示） | swizzle 拷源定制 / gap-report 上报 |
| 测试观感（定性） | 行为可测、data-slot 钩子清晰（本仓 5 测试全绿） | 本轮零测试（评估代码）；样式内联 class 哈希多，选择器钩子以 `astryx-*` 类 + data 属性为主 |

## 踩坑记录

1. **必须引两份基础 CSS**：只 import 主题 CSS 时组件全部裸奔（按钮无边框、勾选框图标撑满卡片）。官方要求全局引 `@astryxdesign/core/reset.css` + `astryx.css` + 主题 CSS。已验证 reset 对 ui-sdk 基线侧零污染。
2. npm 裸名 `astryx` 是无关空包（0.0.0 占位），真身是 `@astryxdesign/*` scope。
3. `DropdownMenuOption` 用 `{id, label, onClick}`，不是 `{value, onSelect}`；Slider props 是联合类型，onChange 参数需显式标 `number`。
4. SSR 水合前点击无效（开发期首击竞态）；`<dialog>` 元素常驻 DOM，判断开关态要看 `open` 属性。
5. 本 Next 版本同目录拒绝双开 dev server（3000 被占则换端口后直接退出）。
6. 主题构建器对 `var(--brand-*)` 静态解析不到会告警——按官方配方把字体变量写在 `typography.family` 即零告警。
7. `astryx init`（写 AGENTS.md/CLAUDE.md 指引块）因权限闸未执行，改跑 `--features theme`；**待用户决定**是否补跑。
8. Toast 无 success 型；TabList 无面板组件——凡此"功能面差"均已写进画廊 demo note。

## 工作量感受

- 主题：单文件 + 一条构建命令，半天内可做到品牌高保真（含 7 条组件/密度规则，其中密度对齐来自真机目测比对）。
- 画廊复刻：6 组 24 组件 + 新增 Data Table，一个工作_session 完成；受控模式让 demo 多写 ~15 个 useState，但心智负担低。
- gap 处理成本：Meter/PasswordInput 这类小件用最近替代 + 笔记记录即可；真要补齐走 swizzle 或 gap-report。

## 决策前剩余验证（下一轮）

1. bundle size 与运行时开销对比（astryx.css + 主题 CSS vs ui-sdk web.css；StyleX 运行时为零）。
2. 依赖健康度：beta 节奏（canary 按小时、stable 1–3 天一个）、0.x 升级成本、Meta 内部 1.3 万应用背书 vs ui-sdk beta.17→23 的破坏面。
3. 可交互 Data Table 深对照（astryx 插件 vs 自建 APG grid 的真实工作量）与 a11y 深测（键盘/读屏，本轮仅静态 + 结构验证）。
4. `astryx init` 的 agent 文档块是否纳入（等用户拍板）。
