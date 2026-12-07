"use client";

import { useState } from "react";
import { AlertDialog } from "@astryxdesign/core/AlertDialog";
import { Avatar } from "@astryxdesign/core/Avatar";
import { Button } from "@astryxdesign/core/Button";
import { CheckboxInput } from "@astryxdesign/core/CheckboxInput";
import {
  Collapsible,
  CollapsibleGroup,
} from "@astryxdesign/core/Collapsible";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { Divider } from "@astryxdesign/core/Divider";
import { DropdownMenu } from "@astryxdesign/core/DropdownMenu";
import { NumberInput } from "@astryxdesign/core/NumberInput";
import { Popover } from "@astryxdesign/core/Popover";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { RadioList, RadioListItem } from "@astryxdesign/core/RadioList";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@astryxdesign/core/SegmentedControl";
import { Selector } from "@astryxdesign/core/Selector";
import { Slider } from "@astryxdesign/core/Slider";
import { Switch } from "@astryxdesign/core/Switch";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { Table } from "@astryxdesign/core/Table";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { useToast } from "@astryxdesign/core/Toast";
import { Tooltip } from "@astryxdesign/core/Tooltip";
import { Theme } from "@astryxdesign/core/theme";
import { xWalletReportTheme } from "./x-wallet-report";
// 官方要求：reset + 基底组件样式 + 主题 CSS（见 docs getting-started）
import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import "./x-wallet-report.css";

function Section({
  num,
  title,
  children,
}: {
  num: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="section">
      <div className="section-head">
        <span className="section-num">{num}</span>
        <h2 className="h2">{title}</h2>
      </div>
      <div className="demo-grid">{children}</div>
    </section>
  );
}

function Demo({
  title,
  note,
  full,
  children,
}: {
  title: string;
  note?: string;
  full?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={full ? "card demo full" : "card demo"}>
      <div className="demo-head">
        <h3 className="demo-title">{title}</h3>
        {note ? <span className="demo-note">{note}</span> : null}
      </div>
      {children}
    </div>
  );
}

const campaignRows = [
  {
    id: "uac",
    name: "UAC 序列",
    spend: "¥82,400",
    change: "+12.4%",
    status: "进行中",
  },
  {
    id: "meta",
    name: "Meta 序列",
    spend: "¥64,120",
    change: "-3.2%",
    status: "进行中",
  },
  {
    id: "aso",
    name: "商店优化",
    spend: "¥18,900",
    change: "+0.8%",
    status: "已暂停",
  },
];

export default function AstryxGallery() {
  const showToast = useToast();

  const [name, setName] = useState("X Wallet 月报");
  const [note, setNote] = useState("");
  const [email, setEmail] = useState("");
  const [emailStatus, setEmailStatus] = useState<
    | { type: "error" | "warning" | "success"; message?: string }
    | undefined
  >(undefined);
  const [seats, setSeats] = useState(2);
  const [password, setPassword] = useState("");
  const [scope, setScope] = useState("uac");
  const [density, setDensity] = useState("summary");
  const [includeMeta, setIncludeMeta] = useState(true);
  const [yoy, setYoy] = useState(false);
  const [freq, setFreq] = useState("monthly");
  const [autoSend, setAutoSend] = useState(true);
  const [rowHeight, setRowHeight] = useState(40);
  const [exportOpen, setExportOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState("html");
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [tab, setTab] = useState("overview");

  return (
    <Theme theme={xWalletReportTheme} mode="light">
      <main className="page">
        <header>
          <p className="kicker">X Wallet · astryx 组件评估</p>
          <h1 className="h1">常用组件一览（Astryx）</h1>
          <p className="hlede">
            Astryx 0.7.19 自带样式，品牌经主题 token 覆盖与少量组件规则落地，
            与 shared/brand.css 同源。组件全部为受控 API（value / onChange）。
          </p>
        </header>

        <Section num="01" title="基础">
          <Demo title="Button 变体" note="variant · clickAction">
            <div className="row">
              <Button variant="primary" label="主要操作" />
              <Button label="次要操作" />
              <Button variant="destructive" label="危险操作" />
              <Button isDisabled label="已禁用" />
              <Button
                variant="primary"
                label="异步保存"
                clickAction={() =>
                  new Promise((resolve) => setTimeout(resolve, 1500))
                }
              />
            </div>
            <p className="demo-note">
              最后一颗经 clickAction 返回 Promise 后进入 loading，焦点保留、
              aria-disabled 阻止重复提交。
            </p>
          </Demo>

          <Demo title="Avatar · Divider" note="图片失败时自动回落首字母">
            <div className="row">
              <Avatar src="/next.svg" name="X Wallet" alt="项目头像" />
              <Avatar name="Roy Yuan" />
              <Avatar name="更多 3 位成员" />
            </div>
            <Divider />
            <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.8125rem" }}>
              分隔线同样取自 --line，不参与任何状态表达。
            </p>
          </Demo>
        </Section>

        <Section num="02" title="表单输入">
          <Demo title="TextInput · TextArea" note="label/value/onChange 一体">
            <div className="stack">
              <TextInput
                label="项目名称"
                value={name}
                onChange={setName}
                description="出现在导出文件名里。"
              />
              <TextArea
                label="备注"
                placeholder="写点什么…"
                rows={3}
                value={note}
                onChange={setNote}
              />
            </div>
          </Demo>

          <Demo title="校验" note="status 对象驱动，提交后显示">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (!email) {
                  setEmailStatus({ type: "error", message: "请输入邮箱地址。" });
                } else if (!/\S+@\S+\.\S+/.test(email)) {
                  setEmailStatus({
                    type: "error",
                    message: "格式应为 name@example.com。",
                  });
                } else {
                  setEmailStatus({ type: "success", message: "可以提交。" });
                }
              }}
              className="stack"
            >
              <TextInput
                type="email"
                label="邮箱"
                isRequired
                placeholder="name@example.com"
                value={email}
                onChange={(value) => {
                  setEmail(value);
                  setEmailStatus(undefined);
                }}
                status={emailStatus}
              />
              <div className="row">
                <Button type="submit" variant="primary" label="提交" />
              </div>
            </form>
          </Demo>

          <Demo title="NumberInput" note="hasNumberSteppers 显示 ± 按钮">
            <NumberInput
              label="席位数量"
              value={seats}
              onChange={setSeats}
              min={1}
              hasNumberSteppers
              description="每个席位对应一位成员。"
            />
          </Demo>

          <Demo title="密码输入" note="gap：无独立密码组件">
            <TextInput
              type="password"
              label="密码"
              value={password}
              onChange={setPassword}
              description="至少 8 位。"
            />
            <p className="demo-note">
              Astryx 无 PasswordInput：TextInput 支持 type=password，
              但没有显示/隐藏切换控件——按共识记入映射表，不硬造。
            </p>
          </Demo>

          <Demo title="Selector（对应 Select）" note="弹出列表，键盘输入可检索">
            <Selector
              label="统计口径"
              value={scope}
              onChange={(value) => setScope(value ?? "uac")}
              options={[
                { value: "uac", label: "UAC 序列" },
                { value: "meta", label: "Meta 序列" },
                { value: "both", label: "UAC + Meta" },
              ]}
              description="决定读数与明细的数据源。"
            />
          </Demo>

          <Demo title="SegmentedControl" note="受控 + aria label">
            <div className="stack">
              <span style={{ fontSize: "0.875rem", fontWeight: 600 }}>
                明细视图
              </span>
              <SegmentedControl
                label="明细视图"
                value={density}
                onChange={setDensity}
              >
                <SegmentedControlItem value="summary" label="摘要" />
                <SegmentedControlItem value="full" label="全量" />
              </SegmentedControl>
            </div>
          </Demo>
        </Section>

        <Section num="03" title="选择控件">
          <Demo title="CheckboxInput" note="label/description 一体">
            <div className="stack">
              <CheckboxInput
                label="包含 Meta 数据"
                description="关闭后只看 UAC。"
                value={includeMeta}
                onChange={setIncludeMeta}
              />
              <CheckboxInput
                label="附带同比图"
                description="颜色仅为区分年份，非优劣。"
                value={yoy}
                onChange={setYoy}
              />
            </div>
          </Demo>

          <Demo title="RadioList" note="箭头键在组内移动">
            <RadioList label="发送频率" value={freq} onChange={setFreq}>
              <RadioListItem label="每月" value="monthly" />
              <RadioListItem label="每周" value="weekly" />
              <RadioListItem label="不发送" value="off" />
            </RadioList>
          </Demo>

          <Demo title="Switch" note="立即生效的开关">
            <Switch
              label="每月 1 日自动发送"
              description="凌晨生成并邮件发送。"
              value={autoSend}
              onChange={setAutoSend}
            />
          </Demo>

          <Demo title="Slider" note="valueDisplay=text 行内显示数值">
            <Slider
              label="图表行高"
              value={rowHeight}
              onChange={(value: number) => setRowHeight(value)}
              min={0}
              max={100}
              formatValue={(value) => `${value}px`}
              valueDisplay="text"
            />
          </Demo>
        </Section>

        <Section num="04" title="反馈">
          <Demo title="ProgressBar" note="isIndeterminate 为不确定态">
            <div className="stack">
              <ProgressBar label="正在导出" value={64} hasValueLabel />
              <ProgressBar label="正在连接" isIndeterminate />
            </div>
          </Demo>

          <Demo title="Meter" note="gap：无对应组件">
            <p className="demo-note">
              Astryx 174 个组件中没有 Meter（区间读数）。最近的是
              ProgressBar（任务进度语义不同）——按共识记入映射表，不硬造。
            </p>
          </Demo>

          <Demo title="Tooltip" note="children 即触发元素">
            <div style={{ margin: 0 }}>
              花费为含税金额，
              <Tooltip content="中国外汇交易中心，当月 1 日中间价">
                <span className="inline-trigger">查看汇率来源</span>
              </Tooltip>
              。
            </div>
          </Demo>

          <Demo title="Toast" note="useToast 钩子，无 Provider">
            <div className="row">
              <Button
                label="普通通知"
                onClick={() => showToast({ body: "已保存 · 改动已同步。" })}
              />
              <Button
                label="完成通知"
                onClick={() => showToast({ body: "导出完成" })}
              />
              <Button
                label="错误通知"
                onClick={() =>
                  showToast({ body: "导出失败 · 请重试。", type: "error" })
                }
              />
            </div>
            <p className="demo-note">
              Astryx Toast 只有 info / error 两型，无 success——
              对比 ui-sdk 的 toast.success 记入笔记。
            </p>
          </Demo>
        </Section>

        <Section num="05" title="浮层">
          <Demo title="Dialog" note="受控开关，DialogHeader 管标题">
            <div className="row">
              <Button
                variant="primary"
                label="打开弹层"
                onClick={() => setExportOpen(true)}
              />
            </div>
            <Dialog
              isOpen={exportOpen}
              onOpenChange={setExportOpen}
              padding={4}
            >
              <DialogHeader
                title="导出设置"
                subtitle="导出为单文件 HTML，断网也能阅读。"
              />
              <div className="stack" style={{ marginTop: 16 }}>
                <Selector
                  label="文件格式"
                  value={exportFormat}
                  onChange={(value) => setExportFormat(value ?? "html")}
                  options={[
                    { value: "html", label: "单文件 HTML" },
                    { value: "pdf", label: "PDF" },
                  ]}
                />
                <div className="row">
                  <Button
                    label="取消"
                    onClick={() => setExportOpen(false)}
                  />
                  <Button
                    variant="primary"
                    label="导出"
                    onClick={() => {
                      setExportOpen(false);
                      showToast({ body: "已导出" });
                    }}
                  />
                </div>
              </div>
            </Dialog>
          </Demo>

          <Demo title="AlertDialog" note="title/description/actionLabel 一体">
            <div className="row">
              <Button
                variant="destructive"
                label="删除草稿"
                onClick={() => setDeleteOpen(true)}
              />
            </div>
            <AlertDialog
              isOpen={deleteOpen}
              onOpenChange={setDeleteOpen}
              title="删除草稿？"
              description="草稿与手动调整都会删除，无法恢复。"
              actionLabel="确认删除"
              cancelLabel="取消"
              onAction={() =>
                showToast({ body: "草稿已删除。", type: "error" })
              }
            />
          </Demo>

          <Demo title="Popover" note="content 是 prop，children 是触发器">
            <div className="row">
              <Popover
                label="分享链接"
                isOpen={shareOpen}
                onOpenChange={setShareOpen}
                content={
                  <div className="stack">
                    <strong>分享链接</strong>
                    <span style={{ color: "var(--muted)", fontSize: "0.8125rem" }}>
                      持有链接的人可以查看。
                    </span>
                    <Button
                      label="完成"
                      onClick={() => setShareOpen(false)}
                    />
                  </div>
                }
              >
                <Button label="分享" />
              </Popover>
            </div>
          </Demo>

          <Demo title="DropdownMenu（对应 Menu）" note="数据驱动 items">
            <div className="row">
              <DropdownMenu
                button={{ label: "更多操作" }}
                items={[
                  {
                    id: "rename",
                    label: "重命名",
                    onClick: () => showToast({ body: "选择了：rename" }),
                  },
                  {
                    id: "duplicate",
                    label: "复制副本",
                    onClick: () => showToast({ body: "选择了：duplicate" }),
                  },
                  {
                    id: "archive",
                    label: "归档",
                    onClick: () => showToast({ body: "选择了：archive" }),
                  },
                ]}
              />
            </div>
          </Demo>
        </Section>

        <Section num="06" title="导航与内容">
          <Demo title="TabList（面板手动渲染）" note="导航型，无面板组件" full>
            <div className="stack">
              <TabList value={tab} onChange={setTab} hasDivider>
                <Tab value="overview" label="概览" />
                <Tab value="detail" label="明细" />
                <Tab value="compare" label="同比" />
              </TabList>
              <div hidden={tab !== "overview"}>
                概览面板。Astryx 的 TabList 是导航条，面板要自己挂——
                对比 ui-sdk Tabs 自带 TabsPanel 与焦点管理。
              </div>
              <div hidden={tab !== "detail"}>
                明细面板。这里的 hidden 保持挂载，等价 ui-sdk 的保留状态。
              </div>
              <div hidden={tab !== "compare"}>
                同比面板。颜色仅为区分年份，非优劣。
              </div>
            </div>
          </Demo>

          <Demo title="CollapsibleGroup（对应 Accordion）" note="type=single" full>
            <CollapsibleGroup type="single" hasDividers>
              <Collapsible trigger="口径是什么？" value="scope" defaultIsOpen={false}>
                注册事件，30 天归因窗口。
              </Collapsible>
              <Collapsible trigger="边界有哪些？" value="boundary" defaultIsOpen={false}>
                不含自然量与站内推荐。
              </Collapsible>
            </CollapsibleGroup>
          </Demo>

          <Demo title="Data Table（新增对照）" note="Table 组件自带" full>
            <Table
              data={campaignRows}
              idKey="id"
              hasHover
              columns={[
                { key: "name", header: "序列" },
                { key: "spend", header: "本月花费" },
                { key: "change", header: "环比" },
                { key: "status", header: "状态" },
              ]}
            />
            <p className="demo-note">
              Astryx Table 自带排序 / 多选 / 分页 / 虚拟滚动插件
              （useTableSortable 等）。ui-sdk 侧无 Table 原语，
              对应卡片为按共识手搓的实现。
            </p>
          </Demo>
        </Section>

        <footer className="footer">
          @astryxdesign/core 0.7.19 · 品牌取自 X Wallet 月报视觉规范 ·
          主题 x-wallet-report 锚定 shared/brand.css
        </footer>
      </main>
    </Theme>
  );
}
