# @ui-sdk/core 与 @ui-sdk/react：维护方及 beta.17 → beta.23 变化

- 研究日期：2026-12-01（UTC 时间均明确带 `Z`）
- 本地仓库：`~/codes/ui-sdk-test`
- 范围：只读研究；未安装、升级或运行依赖，未修改项目代码。
- 证据优先级：npm Registry 元数据与 provenance > 官方仓库固定提交、tag、Release/CHANGELOG > npm 发布包 diff。未采用二手文章。

## 结论摘要

1. **已验证事实（高置信度）**：两包的 npm `repository` 均指向 [`vercel-labs/ui`](https://github.com/vercel-labs/ui)，分别对应 `packages/core`、`packages/react`。beta.23 的 npm SLSA provenance 又将两个 tarball 绑定到该仓库的提交 [`c6f710376d1b93e9f99fa528986f90684ee02eb5`](https://github.com/vercel-labs/ui/commit/c6f710376d1b93e9f99fa528986f90684ee02eb5) 和 `.github/workflows/release.yml`，不是仅凭包名猜测来源。
2. **已验证事实（高置信度）**：仓库所有者是 GitHub 已验证组织 **Vercel Labs**，组织资料链接 `https://vercel.com`；UI SDK 官网有 Vercel 品牌链接，官方 README 使用 Vercel Beta Terms 和 `responsible.disclosure@vercel.com`。因此把它表述为 **Vercel Labs 下的 Vercel 官方/关联开源项目**有充分一手证据。
3. **证据边界**：npm `maintainers` 当前只列出 `shadcn <m@shadcn.com>`，实际发布者是 GitHub Actions OIDC。提交历史显示 `shadcn` 是主要代码作者，其 GitHub 资料自称 `company: @vercel`；但这些信息**不能单独证明完整团队名单、雇佣关系或“唯一维护者”**。仓库未找到公开的 `GOVERNANCE`、`MAINTAINERS` 或 `.github/CODEOWNERS` 名单。
4. **已验证事实（高置信度）**：本地两包均为 **0.1.0-beta.17**；截至研究时，npm `latest` 与 `beta` 均为 **0.1.0-beta.23**。npm 实际发布的中间版本是 **beta.18、beta.19、beta.20、beta.23**。
5. **容易遗漏的事实**：两包在 npm 上均没有 beta.21、beta.22，也没有对应 GitHub tag/Release；但官方 CHANGELOG 有这两个版本，相关提交位于 beta.23 的直接祖先链。因此从 npm beta.20 升到 beta.23，**也会接收 beta.21/22 的源码变化**，不能把跳号理解为没有这些变化。
6. **变化主线**：agent 的页面理解、跨关闭区域操作、值校验与异步步骤语义大幅增强；Carousel 新增禁用、网格布局和进度 CSS 变量；同时有大量 IME、SSR/hydration、焦点/弹出层、表单、键盘可访问性、内存与渲染性能修复。beta.23 自身只有一项 core CSS 修复，React 仅同步 core 版本。
7. **升级风险**：官方全部标为 Patch Changes，但存在有意的行为变化，例如无效 agent 操作从“成功/静默处理”改为失败、输入值校验更严格。Public Beta 条款也明确 API 和行为可能变化，不能把 Patch 等同于完全无兼容风险。

---

## 1. 本地基线与 npm 最新版本

### 1.1 本地基线

`package.json` 的依赖声明均为 `^0.1.0-beta.17`；`package-lock.json` 和本地 `node_modules` 的实际版本均为 `0.1.0-beta.17`。lockfile 中的 integrity 与 npm Registry 返回值一致：

- core：`sha512-wBWNqT0Qf1sE6fqD1XuBnSGBFcY6+cek1z7rKl/r4j2bsv2or9i7z44PLy0J9hmflm3IJ5MLW0P4ur2H9BCIvg==`
- react：`sha512-oAJu+/e8woA5gboO28nm3aiO2qZbjccGc8hukCijSz3biX71AYBw8mo14HkMAZUuPlbSnzVAuNYQMaW0z8vsrw==`

复核命令（只读）：

```bash
cd ~/codes/ui-sdk-test
node -p "require('./node_modules/@ui-sdk/core/package.json').version"
node -p "require('./node_modules/@ui-sdk/react/package.json').version"
node -e "const l=require('./package-lock.json'); for (const p of ['core','react']) console.log(l.packages['node_modules/@ui-sdk/'+p])"
```

### 1.2 npm 发布序列与时间

以下来自 npm Registry 的 `time`、`versions`、`dist-tags`，不是 GitHub Release 时间；两者相差数分钟属于不同事件。

| 版本 | core npm 发布时间 | react npm 发布时间 | 两包共同 tag 指向的提交 |
|---|---|---|---|
| beta.17（基线） | 2026-11-24T17:19:15.116Z | 2026-11-24T17:15:50.851Z | [`d850982bd8aed202e07009825c3d9daf643fa24e`](https://github.com/vercel-labs/ui/commit/d850982bd8aed202e07009825c3d9daf643fa24e) |
| beta.18 | 2026-11-26T19:49:52.265Z | 2026-11-26T19:51:59.298Z | [`e9085baf8f02ccbabebfbd743546532cff74943f`](https://github.com/vercel-labs/ui/commit/e9085baf8f02ccbabebfbd743546532cff74943f) |
| beta.19 | 2026-11-27T21:25:20.328Z | 2026-11-27T21:24:54.863Z | [`e452fd31e87d1da889358759649b3de211e1fdba`](https://github.com/vercel-labs/ui/commit/e452fd31e87d1da889358759649b3de211e1fdba) |
| beta.20 | 2026-11-29T12:09:31.308Z | 2026-11-29T12:10:37.855Z | [`308522b1be92bde6d0137a5058ccd264a88e5f57`](https://github.com/vercel-labs/ui/commit/308522b1be92bde6d0137a5058ccd264a88e5f57) |
| beta.21 / beta.22 | **npm 无此版本** | **npm 无此版本** | 无公开对应 tag；版本提交见后文 |
| beta.23 | 2026-11-30T20:26:59.646Z | 2026-11-30T20:26:06.054Z | [`c6f710376d1b93e9f99fa528986f90684ee02eb5`](https://github.com/vercel-labs/ui/commit/c6f710376d1b93e9f99fa528986f90684ee02eb5) |

一手来源与复核：

- [core Registry 元数据](https://registry.npmjs.org/@ui-sdk%2fcore)；[react Registry 元数据](https://registry.npmjs.org/@ui-sdk%2freact)

```bash
npm view @ui-sdk/core dist-tags versions time --json
npm view @ui-sdk/react dist-tags versions time --json
npm view @ui-sdk/core@0.1.0-beta.21 version   # E404
npm view @ui-sdk/react@0.1.0-beta.22 version   # E404
gh api 'repos/vercel-labs/ui/git/ref/tags/@ui-sdk/core@0.1.0-beta.23'
gh api 'repos/vercel-labs/ui/git/ref/tags/@ui-sdk/react@0.1.0-beta.23'
```

### 1.3 发布包确实发生了变化

`npm diff --diff-name-only` 的条目数如下。**它只是发布 tarball 中有差异的路径数，包含编译后的 `dist`、类型与文档，不等于源码提交数，也不等于独立功能数。**

| npm 相邻版本 | core 差异路径 | react 差异路径 |
|---|---:|---:|
| beta.17 → beta.18 | 154 | 58 |
| beta.18 → beta.19 | 100 | 13 |
| beta.19 → beta.20 | 147 | 11 |
| beta.20 → beta.23 | 65 | 14 |

可复核示例：

```bash
npm diff --diff=@ui-sdk/core@0.1.0-beta.17 --diff=@ui-sdk/core@0.1.0-beta.23 --diff-name-only
npm diff --diff=@ui-sdk/react@0.1.0-beta.17 --diff=@ui-sdk/react@0.1.0-beta.23 --diff-name-only
npm diff --diff=@ui-sdk/react@0.1.0-beta.17 --diff=@ui-sdk/react@0.1.0-beta.23 package.json
```

最后一项还验证：React 包的 `@ui-sdk/core` peer dependency 从 `^0.1.0-beta.17` 改为 `^0.1.0-beta.23`；`react >=19`、`react-dom >=19`、可选 `@types/react >=19.2.10` 未变。core 的 manifest 除自身版本外未见依赖变化。

---

## 2. 项目由谁维护：事实、推断与未知

### 2.1 官方仓库和 npm 包的对应关系

**事实，高置信度：** npm 元数据明确给出：

- core：`git+https://github.com/vercel-labs/ui.git`，`directory: packages/core`
- react：同一仓库，`directory: packages/react`
- 两包 homepage 均为 <https://ui-sdk.dev>，许可证为 Apache-2.0。

beta.23 还有更强的密码学溯源：npm 的 SLSA provenance 将 core、react tarball 的 SHA-512 摘要分别绑定到官方仓库 `main` 的提交 `c6f7103…`，构建工作流为 `.github/workflows/release.yml`，运行记录为 [Actions run 46504733293](https://github.com/vercel-labs/ui/actions/runs/46504733293)。

一手来源：

- [core beta.23 attestations](https://registry.npmjs.org/-/npm/v1/attestations/@ui-sdk%2fcore@0.1.0-beta.23)
- [react beta.23 attestations](https://registry.npmjs.org/-/npm/v1/attestations/@ui-sdk%2freact@0.1.0-beta.23)
- [发布工作流固定版本](https://github.com/vercel-labs/ui/blob/c6f710376d1b93e9f99fa528986f90684ee02eb5/.github/workflows/release.yml)

```bash
npm view @ui-sdk/core@0.1.0-beta.23 repository homepage maintainers dist --json
npm view @ui-sdk/react@0.1.0-beta.23 repository homepage maintainers dist --json
curl -fsSL 'https://registry.npmjs.org/-/npm/v1/attestations/@ui-sdk%2fcore@0.1.0-beta.23' \
  | jq '.attestations[] | {predicateType, payload:(.bundle.dsseEnvelope.payload|@base64d|fromjson)}'
```

### 2.2 Vercel Labs / Vercel 的可核实背景

**事实，高置信度：**

- GitHub 组织 [`vercel-labs`](https://github.com/vercel-labs) 的 API 资料为 `name: Vercel Labs`、`is_verified: true`、`blog: https://vercel.com`、`email: support@vercel.com`、`twitter_username: vercel`，简介为 “Develop. Preview. Ship. Creators of Next.js.”。来源：[GitHub 组织 API](https://api.github.com/orgs/vercel-labs)。
- [UI SDK 官网](https://ui-sdk.dev) 页眉/页脚链接 Vercel，并把源码链接到 `vercel-labs/ui`。
- [官方 README](https://github.com/vercel-labs/ui/blob/c6f710376d1b93e9f99fa528986f90684ee02eb5/README.md) 明确 “UI SDK is currently in beta”，适用 [Vercel Beta Terms](https://vercel.com/docs/release-phases/public-beta-agreement)，安全披露邮箱为 `responsible.disclosure@vercel.com`。
- [Vercel 官方 About 页](https://vercel.com/about) 将自身描述为 “agentic infrastructure for every app and agent”，即面向应用与 agent 的基础设施平台；这可作为公司当前业务背景的一手自述，而不是第三方介绍。

**合理推断，高置信度：** 综合已验证组织所有权、Vercel 官网互链、Vercel 条款和安全渠道，可将 UI SDK 称为 **Vercel Labs 主办的 Vercel 官方/关联项目**。更具体的“由 Vercel 哪个内部团队负责”则没有公开证据。

### 2.3 `shadcn` 与自动化发布能说明什么

**事实：**

- npm `maintainers` 只显示 `shadcn <m@shadcn.com>`；各版本 `_npmUser` 为 `GitHub Actions <npm-oidc-no-reply@github.com>`。
- 官方 release workflow 使用 Changesets，并通过 npm trusted publishing/OIDC 发布；workflow 注释明确“no token, and every version gets provenance”。
- 对研究时每个包路径最近 100 个 GitHub commit 的统计：core 为 `shadcn` 94、Actions bot 5、`shuding` 1；react 为 `shadcn` 81、Actions bot 17、`benjamincanac` 1、`shuding` 1。这里只说明近期代码作者分布，**不是完整贡献者或维护者名单**。
- [`shadcn` 的 GitHub 个人资料](https://github.com/shadcn) 自称 `company: @vercel`。这是本人公开资料，不是独立雇佣关系证明。

```bash
npm view @ui-sdk/core@0.1.0-beta.23 maintainers _npmUser --json
gh api users/shadcn
gh api 'repos/vercel-labs/ui/commits?sha=main&path=packages/core&per_page=100' \
  --jq '[.[]|.author.login//.commit.author.name] | group_by(.) | map({author:.[0],commits:length})'
gh api 'repos/vercel-labs/ui/commits?sha=main&path=packages/react&per_page=100' \
  --jq '[.[]|.author.login//.commit.author.name] | group_by(.) | map({author:.[0],commits:length})'
```

**结论边界：** 可以写“npm 维护者条目为 shadcn，且 shadcn 是近期主要代码作者”；不应写成“npm 用户名已经证明真实团队”“shadcn 是唯一维护者”或“所有作者均为 Vercel 员工”。

### 2.4 查不到的信息

- 未找到公开完整维护团队名单、内部团队名称、角色分工、支持 SLA 或可独立核实的成员雇佣关系。
- 仓库树中未找到 `GOVERNANCE`、`MAINTAINERS`、`AUTHORS`；`.github/CODEOWNERS` 返回 404。公开贡献指南只说明 issue、PR、安全和行为准则流程。
- npm 没有 beta.21/22、GitHub 也无对应 tag/Release 的**原因**未公开；不能推断是发布失败、撤回或刻意跳过。

复核：

```bash
gh api 'repos/vercel-labs/ui/git/trees/main?recursive=1' \
  --jq '.tree[] | select(.path | test("(^|/)(GOVERNANCE|MAINTAINERS|AUTHORS|CODEOWNERS)(\\.|$)";"i")) | .path'
gh api repos/vercel-labs/ui/contents/.github/CODEOWNERS   # 404
```

---

## 3. 逐版本变化

### 阅读说明

- 变更正文来自各版本官方 GitHub Release，并与仓库 `packages/core/CHANGELOG.md`、`packages/react/CHANGELOG.md` 对照；短 commit ID 链接到官方提交。
- 下文按主题归类，同一提交在官方说明中对应多个可见修复时合并描述；纯版本号与 core 依赖提升单独说明。
- “core 条目”也可能影响 React，因为 React 适配器依赖 core；“React 直接条目”是该版本 React Release 另外列出的适配层变化。
- 官方 tag 对照：[beta.18](https://github.com/vercel-labs/ui/commit/e9085baf8f02ccbabebfbd743546532cff74943f)、[beta.19](https://github.com/vercel-labs/ui/commit/e452fd31e87d1da889358759649b3de211e1fdba)、[beta.20](https://github.com/vercel-labs/ui/commit/308522b1be92bde6d0137a5058ccd264a88e5f57)、[beta.23](https://github.com/vercel-labs/ui/commit/c6f710376d1b93e9f99fa528986f90684ee02eb5)。完整源码比较：[beta.17...beta.23](https://github.com/vercel-labs/ui/compare/d850982bd8aed202e07009825c3d9daf643fa24e...c6f710376d1b93e9f99fa528986f90684ee02eb5)（GitHub API 报告 ahead 267、behind 0）。

### 3.1 beta.18（npm：2026-11-26）

官方来源：[core Release](https://github.com/vercel-labs/ui/releases/tag/%40ui-sdk/core%400.1.0-beta.18) · [react Release](https://github.com/vercel-labs/ui/releases/tag/%40ui-sdk/react%400.1.0-beta.18) · [core CHANGELOG 固定版](https://github.com/vercel-labs/ui/blob/e9085baf8f02ccbabebfbd743546532cff74943f/packages/core/CHANGELOG.md)

#### core：agent 与自动化桥接

- [`dacbb42`](https://github.com/vercel-labs/ui/commit/dacbb42)：取消正在排队等待另一 `act` 的调用会立即以 cancelled 结束，不再等前一个调用完成；被取消调用不会执行。
- [`f34088c`](https://github.com/vercel-labs/ui/commit/f34088c)、[`d01d785`](https://github.com/vercel-labs/ui/commit/d01d785)、[`89e15f7`](https://github.com/vercel-labs/ui/commit/89e15f7)、[`433d08b`](https://github.com/vercel-labs/ui/commit/433d08b)：Web Components 与 React 行为对齐：可读取已关闭 web popup 的组件、`offPage` 和原状态；用 trigger 命名关闭 popup；无 label 字段从控件读取名称；私密字段错误文本显示 `[redacted]`。
- [`1b357fa`](https://github.com/vercel-labs/ui/commit/1b357fa)：对 `<input type="file">` 写入文本现在返回 `false` 且不改变值，不再抛浏览器错误或在 agent snapshot 中报告未生效文本；`clear` 仍可清空。
- [`898012f`](https://github.com/vercel-labs/ui/commit/898012f)：agent 读取 item 的多个块时在块间加入空格，例如从 `Starter$12` 修正为 `Starter $12`；label、title、description、按钮文本同样处理。
- [`9a7bdc0`](https://github.com/vercel-labs/ui/commit/9a7bdc0)：`setValue` 前仅为具有 `open` 状态的组件临时打开一次来读取选项，不再误用其他用途的 `setOpen`，避免约 4 秒无效等待。
- [`4ebaab3`](https://github.com/vercel-labs/ui/commit/4ebaab3)：Select、Combobox、Listbox 以 `itemToValue` key 指定项目时保存项目原值，不再把 key 当文本保存；对象值列表也不再显示 `[object Object]`。
- [`9fa3dd1`](https://github.com/vercel-labs/ui/commit/9fa3dd1)、[`38efb10`](https://github.com/vercel-labs/ui/commit/38efb10)：打开的 web popup 不再把自身 trigger 重复列为按钮；snapshot 的 items/buttons 按页面顺序排列，各框架一致。
- [`3930e19`](https://github.com/vercel-labs/ui/commit/3930e19)：只遮盖私密字段的值，不再把 Password Input 的 `visible` 或私密列表的 `open` 状态也遮盖。
- [`a250f6e`](https://github.com/vercel-labs/ui/commit/a250f6e)：`set` 导致组件卸载时步骤可正常完成，不再因无法复读状态而误报 “didn't take”。
- [`ea48fe1`](https://github.com/vercel-labs/ui/commit/ea48fe1)：`agent.subscribe` 只报告 snapshot 可见组件的变化（开/关除外）；`observe` 仍报告所有变化。
- [`d5c6249`](https://github.com/vercel-labs/ui/commit/d5c6249)：agent 修改 Slider、Number Input 等提交型值后，仅对目标组件触发一次 `onValueCommit`，带 `source: "agent"`；未生效、不提交。
- [`1f54804`](https://github.com/vercel-labs/ui/commit/1f54804)：agent `setAll` 可勾选/取消 checkbox group 内所有启用项，不再失败。
- [`54187a7`](https://github.com/vercel-labs/ui/commit/54187a7)：通过 `editor` 连接的 Trigger Menu 在 snapshot 中按字段命名。

#### core：Carousel 新能力与修复

- [`3f1cde1`](https://github.com/vercel-labs/ui/commit/3f1cde1)：新增 `disabled`；禁用时移除相应 roles、slide label 和 inline style，保留 slides 可访问，停止分页并隐藏控制；重新启用会重新测量。
- [`25a3d2a`](https://github.com/vercel-labs/ui/commit/25a3d2a)：新增 `--carousel-display`（默认 flex，可设 grid）；样式 inline 输出，SSR 后在 hydration 前也可按网格布局。
- [`cbd887e`](https://github.com/vercel-labs/ui/commit/cbd887e)：每个 slide 新增逐帧 `--carousel-item-progress`，范围 -1 到 1、静止为 0。
- [`d0d1b07`](https://github.com/vercel-labs/ui/commit/d0d1b07)：开发环境下，loop 无法无缝循环时输出原因并回滚到第一页。
- [`25766c0`](https://github.com/vercel-labs/ui/commit/25766c0)：连续按 Next/Previous 不再使 looping Carousel 错误回滚；不能立即轮换的步骤会等待。
- [`d445dc1`](https://github.com/vercel-labs/ui/commit/d445dc1)：点击边缘露出的 slide 会以 `item-press` 原因分页到该项。

#### core：表单、列表、键盘和可访问性

- [`c81d202`](https://github.com/vercel-labs/ui/commit/c81d202)：checkbox group 初始值即使顺序不同，也按 checkbox 页面顺序读取。
- [`bfa4470`](https://github.com/vercel-labs/ui/commit/bfa4470)：Combobox、Command、Select 搜索框、Autocomplete 在 IME composition 期间保留过滤条件，提交文本后过滤；query callback 新增 `details.composing`（`TextChangeDetails`），提交后再次以 `composing:false` 报告；Async options 的 `setQuery` 跳过 composing 文本。
- [`7e93fda`](https://github.com/vercel-labs/ui/commit/7e93fda)：修复 Combobox create option 最小长度导致 Web 冻结；保留原生包裹 label 提供的字段名；`for` 指向的 label 在控件移除自身 label ref 后仍命名控件；原生 label 获得独立 id，避免与 `<ui-label>` 冲突。
- [`1b06029`](https://github.com/vercel-labs/ui/commit/1b06029)：Vue Combobox 的 input 位于 popup 内时，列表打开期间 trigger 仍留在 Tab 顺序。
- [`01e2e3d`](https://github.com/vercel-labs/ui/commit/01e2e3d)：Web Date/Time Input 的原生 `<label>` 无论点哪里都聚焦第一段。
- [`f57c90a`](https://github.com/vercel-labs/ui/commit/f57c90a)：Field 挂载时控件已聚焦会立即有 `data-focused`；隐藏期间已失焦的控件重新显示时不再误标。
- [`56f180f`](https://github.com/vercel-labs/ui/commit/56f180f)：带 Clear 的非空 Input 中按 Escape 会清空并停止传播，只有已为空时才让外层 Dialog 接收 Escape。
- [`6d6d236`](https://github.com/vercel-labs/ui/commit/6d6d236)、[`c4d98a8`](https://github.com/vercel-labs/ui/commit/c4d98a8)：label 可命名并聚焦 slider/number input 内部控件及 checkbox group 首项；点击 checkbox、switch、radio 的 label 会像原生控件一样同时移动焦点。
- [`a71389a`](https://github.com/vercel-labs/ui/commit/a71389a)：root 提供 `items` 时，单项自身 `disabled` 也会阻止选择、高亮和 typeahead。
- [`b1dcc33`](https://github.com/vercel-labs/ui/commit/b1dcc33)：WebKit 在键盘滚动后报告的无移动 pointermove 不再让 Select 高亮错误跟随指针下项目。
- [`f884ac5`](https://github.com/vercel-labs/ui/commit/f884ac5)：root 带 `items` 的 Select 从首次渲染即显示当前值 icon，不必先打开列表。
- [`edab573`](https://github.com/vercel-labs/ui/commit/edab573)：jsdom 中初始 disabled 的 web switch/checkbox 等，在解除 disabled 后可正常操作。

#### core：弹出层、焦点和 SSR

- [`48bb644`](https://github.com/vercel-labs/ui/commit/48bb644)：Popover、Menu、Select、Combobox、Autocomplete、Date Picker、Tooltip、Hover Card 的 anchor 停止渲染时，以 `anchor-hidden` 关闭；可在 `onOpenChange` 取消。
- [`114d8c9`](https://github.com/vercel-labs/ui/commit/114d8c9)：无退出动画的 Dialog/Popover 关闭也会把焦点送到 `finalFocus`。
- [`d6d48c9`](https://github.com/vercel-labs/ui/commit/d6d48c9)：Menu/Popover 多 trigger 的 SSR HTML 只给首个 trigger id；其移除后由下一个接管。
- [`08e1538`](https://github.com/vercel-labs/ui/commit/08e1538)：触摸打开 Dialog、Alert Dialog、Drawer、Popover 时也应用显式 `initialFocus`；默认 `auto` 仍避免自动弹出软键盘。
- [`fda6df7`](https://github.com/vercel-labs/ui/commit/fda6df7)：content/backdrop 的 `data-ending-style` 保留到两者退出都完成，避免一个先恢复打开态外观。
- [`359cbf3`](https://github.com/vercel-labs/ui/commit/359cbf3)：Tab 把焦点移出页面时，非模态 popup 会关闭，不再把焦点留在 body 且 popup 仍开。
- [`a937036`](https://github.com/vercel-labs/ui/commit/a937036)：Vue Drawer 在 RTL 页面保持指定左右侧。
- [`7b35172`](https://github.com/vercel-labs/ui/commit/7b35172)、[`bd7d0c7`](https://github.com/vercel-labs/ui/commit/bd7d0c7)：Drawer 内容缩小时保持贴边；正在关闭的 scroll-snap sheet 不再被 swipe 滚回屏幕。
- [`8250b4d`](https://github.com/vercel-labs/ui/commit/8250b4d)：Web Slider 从 Field label 获取 agent 名称；thumb input 不再 `pointer-events:none`，便于只定位可接收指针元素的自动化工具。

#### core：Menu、Navigation、Tabs、其他组件与性能

- [`cabebb5`](https://github.com/vercel-labs/ui/commit/cabebb5)：Menu 的 group、label、separator、radio group、indicator、content、viewport 不再因自身不展示的 store 变化而更新。
- [`f52f049`](https://github.com/vercel-labs/ui/commit/f52f049)：Menu 的方向键、Home/End、typeahead 跳过 `hidden`、`display:none`、`inert` 项。
- [`7b835b0`](https://github.com/vercel-labs/ui/commit/7b835b0)：只有 submenu trigger 有 icon 的 Menu，在打开时也设置 `data-has-icons`。
- [`0da01a3`](https://github.com/vercel-labs/ui/commit/0da01a3)：点击已由 hover 打开的 Menubar trigger 会把焦点保留在菜单中。
- [`ef2d737`](https://github.com/vercel-labs/ui/commit/ef2d737)、[`b930273`](https://github.com/vercel-labs/ui/commit/b930273)：Navigation Menu 沿栏移动指针可立即切换 trigger；受控 `value` 下 ArrowDown 也会把焦点移入打开面板。
- [`3280bf1`](https://github.com/vercel-labs/ui/commit/3280bf1)、[`045ee98`](https://github.com/vercel-labs/ui/commit/045ee98)、[`dea5a58`](https://github.com/vercel-labs/ui/commit/dea5a58)、[`c78056f`](https://github.com/vercel-labs/ui/commit/c78056f)：Tabs/Segmented Control indicator 在定位后设置 `data-visible`；三类 indicator 新增 `followHover`；修复小数尺寸造成最多半像素误差；祖先隐藏列表时保留最后位置。
- [`3ec94a9`](https://github.com/vercel-labs/ui/commit/3ec94a9)、[`bb2b57f`](https://github.com/vercel-labs/ui/commit/bb2b57f)、[`8636bcf`](https://github.com/vercel-labs/ui/commit/8636bcf)：manual Tabs 的 Tab/Shift+Tab 可正确离开 tab list；同一更新新增并选择 tab 时有方向并滚入视图；键盘导航跳过隐藏 tab。
- [`8c1d281`](https://github.com/vercel-labs/ui/commit/8c1d281)、[`a56b595`](https://github.com/vercel-labs/ui/commit/a56b595)：Token Input 内 Trigger Menu 更早写入 `aria-autocomplete`/`aria-haspopup`；受控打开的 Trigger Menu 关闭时不再朗读未过滤建议数。
- [`d6174a5`](https://github.com/vercel-labs/ui/commit/d6174a5)：渲染 Toggle 的 ToolbarButton 在 toolbar 中只占一个导航项。
- [`3f14aca`](https://github.com/vercel-labs/ui/commit/3f14aca)、[`d438ee3`](https://github.com/vercel-labs/ui/commit/d438ee3)：点击 `aria-disabled` tooltip trigger 不再关闭说明；tooltip 描述多个块时加入空格。
- [`6c1ea68`](https://github.com/vercel-labs/ui/commit/6c1ea68)：React hydration 在展开分支中暂停时，Tree item 保持正确 depth，避免 `aria-level` 等 hydration mismatch。
- [`60e18e1`](https://github.com/vercel-labs/ui/commit/60e18e1)：减少 part 的 render/bind/update 工作，Solid 收益尤其明显；关闭的 Menu 延迟到首次使用再初始化。

#### React 直接变化

- [`0dbff31`](https://github.com/vercel-labs/ui/commit/0dbff31)：CheckboxGroup 内、拥有独立 Field 的 Checkbox 从 SSR HTML 起即使用该 Field：label 正确命名，Field 的 `disabled` 正确禁用。
- React 同时将 core 更新为 beta.18。

### 3.2 beta.19（npm：2026-11-27）

官方来源：[core Release](https://github.com/vercel-labs/ui/releases/tag/%40ui-sdk/core%400.1.0-beta.19) · [react Release](https://github.com/vercel-labs/ui/releases/tag/%40ui-sdk/react%400.1.0-beta.19) · [core CHANGELOG 固定版](https://github.com/vercel-labs/ui/blob/e452fd31e87d1da889358759649b3de211e1fdba/packages/core/CHANGELOG.md)

#### core：agent 读取与操作

- [`3bf9eef`](https://github.com/vercel-labs/ui/commit/3bf9eef)、[`3c7c0df`](https://github.com/vercel-labs/ui/commit/3c7c0df)：隐藏组件被替换时保留名称/ref，不留下无名副本；snapshot/query/按文本操作会排除用户不可达的 items，但列表自身关闭内容仍可读。
- [`3c6a682`](https://github.com/vercel-labs/ui/commit/3c6a682)：agent 临时打开关闭列表读取 items 时，不抢焦点、不在关闭时把焦点送回 trigger，也不让页面 inert。
- [`d985a1d`](https://github.com/vercel-labs/ui/commit/d985a1d)：打开的 Dialog、Alert Dialog、Drawer、Popover 不再以内部 Close 按钮命名；无 title/trigger 时使用内容自身 `aria-label`/`aria-labelledby`。
- [`145f4ed`](https://github.com/vercel-labs/ui/commit/145f4ed)：增强 `press` 的精确文本与“行名+按钮”定位；名称可带 tab/section 前缀；snapshot 增加 `closed` 区域，popup 显示自身文本、空字段显示 placeholder、行文本最长 200 字；`query(closed:true)` 可预览每个关闭区域前 3 行并计数，`gone` 最多 10 项；allow 超时/取消返回 `{error}` 并保留失败步骤，工具注册调用抛错也作为结果错误返回。
- [`357fa1c`](https://github.com/vercel-labs/ui/commit/357fa1c)、[`0d77e53`](https://github.com/vercel-labs/ui/commit/0d77e53)：snapshot 使用列表数据提供的 label，使复制给 `act` 的名称可用；关闭 popup 的 triggers 按页面顺序列出。
- [`c74cb9d`](https://github.com/vercel-labs/ui/commit/c74cb9d)：agent 切换 Tabs 时保留用户原来面板的挂载和输入，直到用户亲自切换并离开。

#### core：通用组件、表单和性能

- [`11fa2b8`](https://github.com/vercel-labs/ui/commit/11fa2b8)：页面加载失败或取消后，`loadMore()` 会重试该页而非跳过。
- [`287cab6`](https://github.com/vercel-labs/ui/commit/287cab6)：关闭的 Popover、Hover Card、Dialog、Alert Dialog、Drawer 延迟到首次使用初始化（显式 `open/defaultOpen/controller/presentation` 除外），减少各框架隐藏 part 的挂载工作。
- [`e39ddd3`](https://github.com/vercel-labs/ui/commit/e39ddd3)、[`db8f09f`](https://github.com/vercel-labs/ui/commit/db8f09f)：受控 Color Picker 保持外部值，不随用户操作脱离；popup 首个可聚焦元素位于 roving group 时聚焦实际 tab stop。
- [`266ee64`](https://github.com/vercel-labs/ui/commit/266ee64)：React Image Cropper zoom input 的键盘事件不会在 `onCropCommit` 后多改一次 crop。
- [`3c9f2ae`](https://github.com/vercel-labs/ui/commit/3c9f2ae)、[`a064071`](https://github.com/vercel-labs/ui/commit/a064071)：晚到的 `defaultCrop` 也应用于首张图并进入 Web 元素类型；`setCrop` 会按图片、aspectRatio、最小尺寸与 maxZoom 约束 crop。
- [`13a20b7`](https://github.com/vercel-labs/ui/commit/13a20b7)：用户修改 Date/Time Input 会在表单上触发原生 `input`/`change`；form reset 不触发。
- [`e3d2015`](https://github.com/vercel-labs/ui/commit/e3d2015)：disabled web toggle/checkbox/switch 可由脚本写 `pressed/checked`，但用户、API、agent 仍不能修改；group 规则仍优先。
- [`85e9e8c`](https://github.com/vercel-labs/ui/commit/85e9e8c)、[`85b8ff8`](https://github.com/vercel-labs/ui/commit/85b8ff8)：嵌套 Field 接管/归还 control 时正确恢复 label、description、name，避免 WebKit 无限互写；带自身 `data-slot` 的嵌套 Field 保持独立。
- [`ac5d54f`](https://github.com/vercel-labs/ui/commit/ac5d54f)：Tabs/Segmented Control 的 list 在入页前 bind 时 indicator 不再抛错。
- [`7d85ff4`](https://github.com/vercel-labs/ui/commit/7d85ff4)：点击 input group 中会移除自身的按钮后，不再把焦点错误移到字段。
- [`097df87`](https://github.com/vercel-labs/ui/commit/097df87)、[`cc6d49e`](https://github.com/vercel-labs/ui/commit/cc6d49e)：range slider 内原生 label 聚焦第一个 thumb；不可直接聚焦的 Web 控件（如 Color Picker）由原生 label 聚焦到内部 input/area thumb。
- [`2d5c7c3`](https://github.com/vercel-labs/ui/commit/2d5c7c3)：不循环 listbox 末端的 disabled option 上按导航键不再反向选择前一项。
- [`f8f3301`](https://github.com/vercel-labs/ui/commit/f8f3301)、[`bcba6a2`](https://github.com/vercel-labs/ui/commit/bcba6a2)：无名 Menu radio group 在内容卸载后仍按组位置保留选择；Menubar 内 item icon 的 `data-has-icons` 写到正确菜单内容而非 bar。
- [`c11c03d`](https://github.com/vercel-labs/ui/commit/c11c03d)：Navigation Menu 最后一项之后无其他可聚焦元素时，Tab 可离开页面并关闭 panel，不再困在 panel。
- [`6474fcb`](https://github.com/vercel-labs/ui/commit/6474fcb)：popup 的 `container` 内打开 sheet 时，点击旁侧只关闭该 sheet。
- [`b8b25ff`](https://github.com/vercel-labs/ui/commit/b8b25ff)、[`88e304f`](https://github.com/vercel-labs/ui/commit/88e304f)：空 Number Input 的 PageUp/PageDown、Shift/Alt+方向键按大/小步进；百分比/整币值的 Alt 小步进和离步进小数正确显示。
- [`c4f14ac`](https://github.com/vercel-labs/ui/commit/c4f14ac)：Svelte/Vue OTP Input 的应用改写值后，pattern 重新要求完整代码，避免部分代码通过校验。
- [`a07c1cc`](https://github.com/vercel-labs/ui/commit/a07c1cc)：popup `setOpen(open)` 在已经处于/正在转向目标状态时无操作，避免受控回写重新打开并移动焦点；显式 `open()` 行为不变。
- [`a404878`](https://github.com/vercel-labs/ui/commit/a404878)、[`bceabfe`](https://github.com/vercel-labs/ui/commit/bceabfe)：React Date Picker 清空应用所设日期时报告 `null`，避免背后改文本，form reset 后所有 input 重写文本；Number Input 从空值步进再清空也报告 `null`。
- [`3cce759`](https://github.com/vercel-labs/ui/commit/3cce759)：相邻 panel 达 `maxSize` 时，已折叠 resizable panel 不再被迫展开到 `minSize` 以下。
- [`8b19d98`](https://github.com/vercel-labs/ui/commit/8b19d98)、[`7df40cb`](https://github.com/vercel-labs/ui/commit/7df40cb)、[`655c279`](https://github.com/vercel-labs/ui/commit/655c279)、[`b6cc642`](https://github.com/vercel-labs/ui/commit/b6cc642)：sheet content 新增 `--available-height/width` 描述软键盘上方空间；修复 iOS 动量差一点时回弹、scroll-snap 内容顶部拖拽和 Safari backdrop 变暗问题。
- [`fc57235`](https://github.com/vercel-labs/ui/commit/fc57235)、[`ac251ff`](https://github.com/vercel-labs/ui/commit/ac251ff)：按住键不再触发已被新 shortcut 替代的旧 `repeat:true`；需要 Shift 的符号快捷键可按布局触发。
- [`4d5171e`](https://github.com/vercel-labs/ui/commit/4d5171e)、[`ce26b93`](https://github.com/vercel-labs/ui/commit/ce26b93)：`createStickToBottom` 在字段/widget 内移动 caret 时继续跟随，真正滚动容器时才释放；`prepend()` 不再造成跳动，文档也不再要求它维持上方插行位置。
- [`0b280f6`](https://github.com/vercel-labs/ui/commit/0b280f6)、[`7d58400`](https://github.com/vercel-labs/ui/commit/7d58400)：短距离慢速 swipe 按住后释放会弹回 toast，快速 flick 仍 dismiss；`toast.promise()` 的函数同步抛错也显示 error toast。
- [`0df3568`](https://github.com/vercel-labs/ui/commit/0df3568)：Tree 行以新元素重写时保留 `aria-posinset`/`aria-setsize`。
- [`e028570`](https://github.com/vercel-labs/ui/commit/e028570)：AM/PM 名称同以 P 开头的 locale 中，按 P 正确选择 PM。
- [`10724dd`](https://github.com/vercel-labs/ui/commit/10724dd)：随 core 包发布的 `ui-sdk` skill 增加经用户确认后搜索既有 issue、写失败测试复现、展示后再提交 bug 的流程；这是技能/文档变化，不是浏览器运行时 API。

#### React 直接变化

- 同提交的 core/React 适配修复：[`287cab6`](https://github.com/vercel-labs/ui/commit/287cab6) 延迟关闭 popup 初始化；[`f8f3301`](https://github.com/vercel-labs/ui/commit/f8f3301) 保留 Menu radio 选择；[`a404878`](https://github.com/vercel-labs/ui/commit/a404878) 修复 Date Picker；[`bceabfe`](https://github.com/vercel-labs/ui/commit/bceabfe) 修复 Number Input 清空值。
- [`f49311f`](https://github.com/vercel-labs/ui/commit/f49311f)：每个 `ColorPickerInput` 成为独立 part，多个输入都反映 picker 值并可输入颜色。
- [`38cd51d`](https://github.com/vercel-labs/ui/commit/38cd51d)：同一更新中接管另一 part key 的 part 使用自身 props bind，不再沿用旧 part props，符合 `bind`/`asleep` 文档。
- React 同时将 core 更新为 beta.19。

### 3.3 beta.20（npm：2026-11-29）

官方来源：[core Release](https://github.com/vercel-labs/ui/releases/tag/%40ui-sdk/core%400.1.0-beta.20) · [react Release](https://github.com/vercel-labs/ui/releases/tag/%40ui-sdk/react%400.1.0-beta.20) · [core CHANGELOG 固定版](https://github.com/vercel-labs/ui/blob/308522b1be92bde6d0137a5058ccd264a88e5f57/packages/core/CHANGELOG.md)

#### core

- Agent/CheckboxGroup：[`362a853`](https://github.com/vercel-labs/ui/commit/362a853) 将组内 checkbox 暴露为 agent `items`，`setValue` 接受 label/value，未知值失败；[`091efbe`](https://github.com/vercel-labs/ui/commit/091efbe) 修复 Web checkbox 移除微任务期间 group 更新导致抛错。
- Agent 命名与状态：[`76b19dd`](https://github.com/vercel-labs/ui/commit/76b19dd) 多 trigger 的关闭 Web popup 可用内容 `aria-label` 命名；[`ff7a63a`](https://github.com/vercel-labs/ui/commit/ff7a63a) 有自身 `aria-label` 的 popup 内容优先于 trigger；[`51a6a79`](https://github.com/vercel-labs/ui/commit/51a6a79) snapshot 的 field `errors` 返回错误消息而非 part id，私密字段仍遮盖；[`8c5d8cf`](https://github.com/vercel-labs/ui/commit/8c5d8cf) sheet 形态 Autocomplete/Combobox 保留字段名。
- Agent 步骤语义：[`89c6267`](https://github.com/vercel-labs/ui/commit/89c6267) 等待受控父组件异步渲染后再执行后续步骤，不能错误操作 modal 后方页面；[`820783e`](https://github.com/vercel-labs/ui/commit/820783e) range Slider 的 agent `setValue` 要求与 thumb 数一致的数字数组；[`1eb139e`](https://github.com/vercel-labs/ui/commit/1eb139e) 未产生变化的步骤失败，应用取消的 clear/open/close 也失败，避免后续 save 误执行；但清空本已为空的字段、关闭本已关闭的 popup 仍算成功；[`cdc84c2`](https://github.com/vercel-labs/ui/commit/cdc84c2) snapshot 省略 checkbox/switch 默认值 `"on"`。
- Dialog/Drawer：[`d74caee`](https://github.com/vercel-labs/ui/commit/d74caee) 自定义 `render` 带自身 `data-slot` 时仍保留 Tab trap 和 Escape 优先级；[`139307b`](https://github.com/vercel-labs/ui/commit/139307b) 焦点在打开的非模态 Dialog 外时 Escape 不再被 Dialog 截获；[`9dca5e2`](https://github.com/vercel-labs/ui/commit/9dca5e2) modal 通过 Escape、关闭按钮或 `open={false}` 关闭时，退出动画不再阻止页面点击，backdrop 关闭仍拦截同次双击的第二次点击；[`39d9924`](https://github.com/vercel-labs/ui/commit/39d9924) 受控 Drawer 跟随 `snapPoint` 后停在拖动目标。
- 列表与输入：[`9420288`](https://github.com/vercel-labs/ui/commit/9420288) InputGroup 首帧即显示有文本时的 InputClear；[`4577f9a`](https://github.com/vercel-labs/ui/commit/4577f9a) 挂载时默认高亮项会滚入视图；[`cb87d50`](https://github.com/vercel-labs/ui/commit/cb87d50) 缩放祖先中的 Listbox/Select 等可完整滚动 option 入视图；[`d220d37`](https://github.com/vercel-labs/ui/commit/d220d37) Menu 重开后 typeahead 重新搜索；[`786e6e0`](https://github.com/vercel-labs/ui/commit/786e6e0) 取消 date/time/email/number 输入变更可恢复原值且不抛错；[`1b184b4`](https://github.com/vercel-labs/ui/commit/1b184b4) 在 React Native 等无 `window.addEventListener` 环境首次文本匹配不抛错。
- 其他交互：[`7d2667b`](https://github.com/vercel-labs/ui/commit/7d2667b) iPhone/iPad 上手指略移动的 modal 按钮点击可生效，同时仍阻止背景滚动；[`55d6d72`](https://github.com/vercel-labs/ui/commit/55d6d72) 无 `matchMedia` 时 `presentation="auto"` 使用默认形态而非抛错；[`1bd803f`](https://github.com/vercel-labs/ui/commit/1bd803f) 只读 Rating 的 stars 变为 inert 以通过 axe，原生 radio 仍提交表单；[`b69e6f4`](https://github.com/vercel-labs/ui/commit/b69e6f4) 指针操作 Slider 聚焦 thumb 但不产生 `:focus-visible`；[`0049e24`](https://github.com/vercel-labs/ui/commit/0049e24) iOS Safari 点击 Slider/Color Picker 不再连带点击旁边按钮；[`fac67bf`](https://github.com/vercel-labs/ui/commit/fac67bf) Escape 在 hover delay 内关闭 submenu 后不会重新打开；[`e157932`](https://github.com/vercel-labs/ui/commit/e157932) Trigger Menu 空 part 在无匹配关闭后仍可用 Control+Space 重开；[`e3322b2`](https://github.com/vercel-labs/ui/commit/e3322b2) Waterfall 多 cell 行不再误报同 key。
- 性能：[`a5f9594`](https://github.com/vercel-labs/ui/commit/a5f9594) 元素首次 bind 时更快写入 attributes，改善长 Web Components 列表挂载。

#### React 直接变化

- [`9facdd9`](https://github.com/vercel-labs/ui/commit/9facdd9)：Mac 上 Menu item 从首次打开即显示 Mac 快捷键符号，包括无 `mod` 的 Backspace 等。
- [`32e8817`](https://github.com/vercel-labs/ui/commit/32e8817)：通过 part `render` 渲染的 Button（如 tooltip trigger）恢复 pending 状态；合并事件处理器返回元素自身 handler 的返回值。
- [`f3c85ae`](https://github.com/vercel-labs/ui/commit/f3c85ae)：root option 改变但 part 的 props、attributes 和所读 state 未变时复用同一 React element，使 memoized item 及其子树可跳过重渲染。
- React 同时将 core 更新为 beta.20。

### 3.4 beta.21 与 beta.22：未单独登上 npm，但包含在 beta.23 中

**事实依据：** 官方 CHANGELOG 有 beta.21/22；版本提交 [`4f5659e0f0e1a312d5294d21433109e5e71f4c0f`](https://github.com/vercel-labs/ui/commit/4f5659e0f0e1a312d5294d21433109e5e71f4c0f) 写入 beta.21，[`9e68edf3d89722224cb721e284423fa553fec470`](https://github.com/vercel-labs/ui/commit/9e68edf3d89722224cb721e284423fa553fec470) 写入 beta.22；beta.23 提交 `c6f7103…` 的 parent 正是 `9e68edf…`。npm provenance 又绑定到 `c6f7103…`，所以这些源码变化进入 npm beta.23 的证据链完整。

固定来源：[core CHANGELOG @ beta.23](https://github.com/vercel-labs/ui/blob/c6f710376d1b93e9f99fa528986f90684ee02eb5/packages/core/CHANGELOG.md) · [react CHANGELOG @ beta.23](https://github.com/vercel-labs/ui/blob/c6f710376d1b93e9f99fa528986f90684ee02eb5/packages/react/CHANGELOG.md)

#### beta.21 core：agent 校验、命名与步骤

- [`60c2384`](https://github.com/vercel-labs/ui/commit/60c2384)：应用取消任何 agent 动作（crop、tokens、rotate、collapse、expand、accordion open 等）都会使步骤失败，不再只覆盖普通 set/increment。
- [`9827083`](https://github.com/vercel-labs/ui/commit/9827083)、[`c29512e`](https://github.com/vercel-labs/ui/commit/c29512e)：CheckboxGroup 只列出 agent 可到达的 checkbox，隐藏项名称不进入 snapshot 且不能 setValue；空字段 placeholder 从用户实际输入框读取，修复 Svelte Combobox 与隐藏表单字段差异。
- [`1c5bbbf`](https://github.com/vercel-labs/ui/commit/1c5bbbf)：无子项 Tree/Waterfall、不可折叠或不存在的 Resizable panel 等无处 expand/collapse 会失败；已处于目标状态仍成功；无子项 Tree `expand` 返回 `false`。
- [`1c51135`](https://github.com/vercel-labs/ui/commit/1c51135)、[`a3bc191`](https://github.com/vercel-labs/ui/commit/a3bc191)：`expect` 可检查 Progress/Meter 等只读值，不再读到 `null`；遇到非 DOM labels 列表的同名属性时 snapshot 不再抛错。
- [`2c51e5d`](https://github.com/vercel-labs/ui/commit/2c51e5d)、[`982d9c9`](https://github.com/vercel-labs/ui/commit/982d9c9)、[`1455dbc`](https://github.com/vercel-labs/ui/commit/1455dbc)：agent 对列表型非 value 方法规范为数组；单选 RadioGroup/SegmentedControl 拒绝数组和空文本；Input/Textarea/PasswordInput 只接受文本并遵守 maxLength（数字仍转文本）。
- [`3fe7192`](https://github.com/vercel-labs/ui/commit/3fe7192)：agent 点击 Menu item 会等待 `onSelect/onAction` Promise，拒绝则失败，15 秒后报告仍在运行。
- [`9945702`](https://github.com/vercel-labs/ui/commit/9945702)、[`12af339`](https://github.com/vercel-labs/ui/commit/12af339)：组件在 snapshot 中按页面顺序、父先子后；无 trigger 但有 content 的 Web primitive 恢复由自身命名 part 命名。
- [`cc2582e`](https://github.com/vercel-labs/ui/commit/cc2582e)、[`df2999f`](https://github.com/vercel-labs/ui/commit/df2999f)：agent 将有 label 的 section、由 legend 命名的 fieldset 识别为区域；多行共用一个 popup 时只关联实际打开它的行。
- [`abed07b`](https://github.com/vercel-labs/ui/commit/abed07b)、[`8f985e9`](https://github.com/vercel-labs/ui/commit/8f985e9)、[`2291c8c`](https://github.com/vercel-labs/ui/commit/2291c8c)：Tree/Waterfall 的 setExpanded/setChecked 接受 item label 并拒绝未知名称；单项 Tree 用自身 accessible name 而非 item label；Waterfall 拒绝不存在的 span、错误类型和 expand 项且不改变状态。

#### beta.21 core：组件行为与性能

- [`433b764`](https://github.com/vercel-labs/ui/commit/433b764)：FieldSet 内 radio/checkbox group 在无其他名称时使用 legend，自身 `aria-label/labelledby` 优先。
- [`21919d1`](https://github.com/vercel-labs/ui/commit/21919d1)：Apple `formatShortcut` 修饰键固定为 Control、Option、Shift、Command 顺序。
- [`021d538`](https://github.com/vercel-labs/ui/commit/021d538)：template 中 bind 的表单控件进入页面后仍响应 form reset，并在正确 document 上清理 listener。
- [`3ebc9b8`](https://github.com/vercel-labs/ui/commit/3ebc9b8)：`createGridFocus` 的 Control+Home/End 在首/末行不满时仍到首/末单元格。
- [`919ea82`](https://github.com/vercel-labs/ui/commit/919ea82)：Image Cropper `setCrop` 缺少 x/y/width/height 数值时在变更前抛错，不再产生 NaN。
- [`35162ea`](https://github.com/vercel-labs/ui/commit/35162ea)：Command/Combobox/Autocomplete/可搜索 Select 无结果只由 empty part 宣读一次，不再与共享 announcer 重复。
- [`0c63e51`](https://github.com/vercel-labs/ui/commit/0c63e51)：modal 不再清除页面在 modal 打开期间自行设置的 `inert`。
- [`1b9191a`](https://github.com/vercel-labs/ui/commit/1b9191a)：Navigation Menu 对纯链接或未知值 `setValue` 返回 false 且不误开；snapshot 只列可打开 panel 的 items。
- [`0f7dffc`](https://github.com/vercel-labs/ui/commit/0f7dffc)：`elementOf` 在 trigger 携带 items 时重新找到 Web Trigger Menu input。
- [`708ac1d`](https://github.com/vercel-labs/ui/commit/708ac1d)：同一 commit 挂载多层打开 popup 不再指数级重复显示；官方示例十层从 1,023 次降至 55 次。
- [`6c7715a`](https://github.com/vercel-labs/ui/commit/6c7715a)：Rating 拒绝无对应 star 的分数、负数或超过 max 的值，返回 false 且不改状态。
- [`437655d`](https://github.com/vercel-labs/ui/commit/437655d)、[`6d432b0`](https://github.com/vercel-labs/ui/commit/6d432b0)：带 `items` 的 Select 也隐藏手写但不匹配的 SelectItem；异步搜索结果变化后重新高亮首项，同时保留仍存在的用户高亮。
- [`926c640`](https://github.com/vercel-labs/ui/commit/926c640)：ToggleGroup 不再 toggle 不存在的值，`setValue` 去重。
- [`01f5485`](https://github.com/vercel-labs/ui/commit/01f5485)、[`7157307`](https://github.com/vercel-labs/ui/commit/7157307)：Token Input 在变更前验证文本/token 结构与必填 type/value/label；写入相同值不再把 caret 移到末尾。
- [`87353ee`](https://github.com/vercel-labs/ui/commit/87353ee)：以 parts 写入的 Tree `current` item 渲染后会展开祖先，包括 collapsed+keepMounted 分支。
- [`1991657`](https://github.com/vercel-labs/ui/commit/1991657)：`createVirtualizer` 测量一行只移动其后行，不再重读所有 key/estimate，降低长列表测量成本。
- [`b74a47e`](https://github.com/vercel-labs/ui/commit/b74a47e)：从页面移除的图片保留组件写入的 `src`，便于 Chrome 回收被移除的 Image Cropper。

#### beta.21 React / beta.22 两包

- beta.21 React 直接变化：[`795748d`](https://github.com/vercel-labs/ui/commit/795748d) 自定义包装组件内的 `TreeGroup` 会使 `TreeItem` 成为 branch，与 Solid/Svelte 一致，不再必须显式 `branch`；并同步 core beta.21。
- beta.22 core：[`83e116e`](https://github.com/vercel-labs/ui/commit/83e116e) agent 从 label、legend 或命名字段元素读取名称时也排除 `data-agent-secret` 文本；[`0227ad1`](https://github.com/vercel-labs/ui/commit/0227ad1) 打开预先隐藏渲染的 popup（如 Solid Select list）减少 style/layout pass，纯文本 label 命名不再读取样式。
- beta.22 React 官方条目仅为同步 core beta.22，无额外 React 直接条目。

### 3.5 beta.23（npm：2026-11-30；本研究的 latest）

官方来源：[core Release](https://github.com/vercel-labs/ui/releases/tag/%40ui-sdk/core%400.1.0-beta.23) · [react Release](https://github.com/vercel-labs/ui/releases/tag/%40ui-sdk/react%400.1.0-beta.23) · [版本提交](https://github.com/vercel-labs/ui/commit/c6f710376d1b93e9f99fa528986f90684ee02eb5)

- **core 唯一直接条目**：[`51bada0`](https://github.com/vercel-labs/ui/commit/51bada0019fa597264d3d1ace8932686e9d84db3) 修复 `web.css`：页面自定义 `::selection` 颜色时，获得焦点的 Date Input / Time Input segment 仍保持选中文字可读；此前选中文字可能继承页面颜色并与 segment 填充色相同。
- **React 唯一直接条目**：将 `@ui-sdk/core` 更新到 beta.23；Release 未列新的 React 运行时代码修复。
- 但 npm beta.20 → beta.23 的实际升级仍包含上一节的 beta.21/22 源码变化，不能只看 beta.23 单独 Release 判断升级总差异。

---

## 4. 兼容性重点、证据限制与下一步

### 4.1 对当前项目最值得验证的行为变化

以下是**基于官方变更的合理风险归纳**，不是已在本地运行得到的测试结果：

1. **Agent 自动化断言**：beta.20/21 起，更多无效、被取消、未改变状态的动作会失败；range slider、单选组、文本、tokens、tree/waterfall 的参数校验更严格。依赖旧“静默成功”行为的调用方需要改测试。
2. **IME 与表单**：beta.18 的 composition 回调新增 `details.composing` 并改变过滤时机；日期、时间、数字输入的清空、原生事件、reset 行为有修复。
3. **React SSR/hydration 与渲染**：Checkbox Field SSR、Date Picker 文本、Tree depth、part key 接管、memo 复用均有变化，应覆盖 Next.js 首屏与 hydration。
4. **焦点与弹出层**：`anchor-hidden` 自动关闭、Tab 离页关闭、modal 退出点击、触摸 initialFocus、iOS sheet 等修复可能改变既有交互快照。
5. **样式与 Carousel**：新增 `data-visible`、`followHover`、CSS 变量和 disabled 行为；beta.23 的 selection CSS 是视觉修复，仍应检查项目自定义样式覆盖。
6. **Beta 承诺**：官方 README 明确 framework、API、文档、行为在 GA 前都可能变化，应保留锁文件并做项目级回归，而非只依据 Patch 标签。

### 4.2 发布溯源不等于全部 CI 通过

**已验证事实：** beta.23 的 provenance 对应 [Actions run 46504733293](https://github.com/vercel-labs/ui/actions/runs/46504733293)，其中 `Security specs`、`Pack`、`Publish`、lint/typecheck、unit tests 成功，但总 run 最终为 `failure`；`Docs tests` 与一个 Chromium Playwright 分片失败。发布 workflow 设计上只让 `security` 和 `pack` 阻塞 publish，完整 suite 并行运行。

这不证明 npm 包“不可用”，也不能从汇总状态推断具体失败测试与 beta.23 代码的因果关系；但它说明 **provenance 只证明来源/构建，不证明所有测试全绿**。复核：

```bash
gh api repos/vercel-labs/ui/actions/runs/46504733293 \
  --jq '{conclusion,head_sha,html_url}'
gh api repos/vercel-labs/ui/actions/runs/46504733293/jobs --paginate \
  --jq '.jobs[] | {name,conclusion,html_url}'
```

### 4.3 信息缺口

- 未执行升级或本地运行时测试，因此本文不声称这些变化已在当前 Next.js 应用中验证。
- 未把 267 个源码提交逐一等同于用户可见变化；版本说明采用官方 Release/CHANGELOG，npm diff 用来验证 tarball 确有差异。生成文件差异不代表独立功能。
- beta.21/22 未发布 npm、未建立 tag/Release 的原因未知；只能确认其版本记录和代码进入 beta.23 祖先链。
- 完整维护团队、内部归属与成员身份无公开完整证据；近期作者统计也不能替代治理名单。

### 4.4 建议的下一步（本次未执行）

若以后允许升级，先保留 beta.17 可回滚锁文件，再在本项目针对性测试：agent 失败语义与参数校验、中文 IME、React SSR/hydration、弹出层焦点、移动端 sheet、Carousel 和日期/时间选择样式；同时阅读上述失败 CI job 的具体日志，判断是否触及所用组件。升级后再次运行 `npm diff` 与项目测试，而不只依据版本号或 Patch 标签。

---

## 5. 核心一手来源索引

- npm Registry：[core](https://registry.npmjs.org/@ui-sdk%2fcore) · [react](https://registry.npmjs.org/@ui-sdk%2freact)
- 官方源码：[vercel-labs/ui](https://github.com/vercel-labs/ui) · [固定 beta.23 提交](https://github.com/vercel-labs/ui/commit/c6f710376d1b93e9f99fa528986f90684ee02eb5) · [beta.17...beta.23 比较](https://github.com/vercel-labs/ui/compare/d850982bd8aed202e07009825c3d9daf643fa24e...c6f710376d1b93e9f99fa528986f90684ee02eb5)
- 官方 CHANGELOG：[core](https://github.com/vercel-labs/ui/blob/c6f710376d1b93e9f99fa528986f90684ee02eb5/packages/core/CHANGELOG.md) · [react](https://github.com/vercel-labs/ui/blob/c6f710376d1b93e9f99fa528986f90684ee02eb5/packages/react/CHANGELOG.md)
- 官方 Releases：[core beta.18](https://github.com/vercel-labs/ui/releases/tag/%40ui-sdk/core%400.1.0-beta.18) · [core beta.19](https://github.com/vercel-labs/ui/releases/tag/%40ui-sdk/core%400.1.0-beta.19) · [core beta.20](https://github.com/vercel-labs/ui/releases/tag/%40ui-sdk/core%400.1.0-beta.20) · [core beta.23](https://github.com/vercel-labs/ui/releases/tag/%40ui-sdk/core%400.1.0-beta.23)；React 对应 Release 已在各节列出。
- npm provenance：[core beta.23](https://registry.npmjs.org/-/npm/v1/attestations/@ui-sdk%2fcore@0.1.0-beta.23) · [react beta.23](https://registry.npmjs.org/-/npm/v1/attestations/@ui-sdk%2freact@0.1.0-beta.23)
- 维护方背景：[Vercel Labs GitHub 组织](https://github.com/vercel-labs) · [组织 API](https://api.github.com/orgs/vercel-labs) · [Vercel 官方 About](https://vercel.com/about) · [UI SDK 官网](https://ui-sdk.dev)
