"use client";

import "./agent";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ui-sdk/react/accordion";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@ui-sdk/react/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@ui-sdk/react/avatar";
import { Button } from "@ui-sdk/react/button";
import { Checkbox, CheckboxIndicator } from "@ui-sdk/react/checkbox";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";
import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ui-sdk/react/menu";
import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@ui-sdk/react/meter";
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@ui-sdk/react/number-input";
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from "@ui-sdk/react/password-input";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@ui-sdk/react/popover";
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@ui-sdk/react/progress";
import { Radio, RadioGroup, RadioIndicator } from "@ui-sdk/react/radio";
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/react/select";
import { Separator } from "@ui-sdk/react/separator";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@ui-sdk/react/slider";
import { Switch, SwitchThumb } from "@ui-sdk/react/switch";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs";
import { Textarea } from "@ui-sdk/react/textarea";
import {
  Toast,
  ToastDescription,
  ToastRegion,
  ToastTitle,
  toast,
} from "@ui-sdk/react/toast";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/react/tooltip";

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

export default function Home() {
  return (
    <main className="page">
      <header>
        <p className="kicker">X Wallet · ui-sdk 组件总览</p>
        <h1 className="h1">常用组件一览</h1>
        <p className="hlede">
          组件本身不带样式，外观全部来自品牌 token 与状态属性。所有控件都有可读名字，
          agent 可以直接找到并操作。
        </p>
      </header>

      <Section num="01" title="基础">
        <Demo title="Button 变体" note="data-variant · data-pending">
          <div className="row">
            <Button data-variant="solid">主要操作</Button>
            <Button>次要操作</Button>
            <Button data-variant="destructive">危险操作</Button>
            <Button disabled>已禁用</Button>
            <Button
              data-variant="solid"
              onClick={() => new Promise((resolve) => setTimeout(resolve, 1500))}
            >
              异步保存
            </Button>
          </div>
          <p className="demo-note">
            最后一颗返回 Promise 后会进入 pending，焦点保留、重复点击无效。
          </p>
        </Demo>

        <Demo title="Avatar · Separator" note="图片失败时回落到首字母">
          <div className="row">
            <Avatar className="avatar" role="img" aria-label="项目头像">
              <AvatarImage src="/next.svg" alt="" />
              <AvatarFallback className="avatar">NW</AvatarFallback>
            </Avatar>
            <Avatar className="avatar" role="img" aria-label="Roy Yuan">
              <AvatarFallback>RY</AvatarFallback>
            </Avatar>
            <Avatar className="avatar" role="img" aria-label="另外 3 位成员">
              <AvatarFallback>+3</AvatarFallback>
            </Avatar>
          </div>
          <Separator />
          <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.8125rem" }}>
            分隔线同样取自 --line，不参与任何状态表达。
          </p>
        </Demo>
      </Section>

      <Section num="02" title="表单输入">
        <Demo title="Input · Textarea" note="Field 负责标签与说明的关联">
          <div className="stack">
            <Field name="name">
              <FieldLabel>项目名称</FieldLabel>
              <Input defaultValue="X Wallet 月报" />
              <FieldDescription>出现在导出文件名里。</FieldDescription>
            </Field>
            <Field name="note">
              <FieldLabel>备注</FieldLabel>
              <Textarea placeholder="写点什么…" rows={3} />
            </Field>
          </div>
        </Demo>

        <Demo title="校验" note="提交后显示，随输入更新">
          <form
            onSubmit={(event) => event.preventDefault()}
            className="stack"
          >
            <Field name="email">
              <FieldLabel>邮箱</FieldLabel>
              <Input type="email" required placeholder="name@example.com" />
              <FieldError match="valueMissing">请输入邮箱地址。</FieldError>
              <FieldError match="typeMismatch">
                格式应为 name@example.com。
              </FieldError>
            </Field>
            <div className="row">
              <Button type="submit" data-variant="solid">
                提交
              </Button>
            </div>
          </form>
        </Demo>

        <Demo title="NumberInput" note="± 按钮按住可连续调整">
          <Field>
            <FieldLabel>席位数量</FieldLabel>
            <NumberInput defaultValue={2} min={1}>
              <NumberInputGroup>
                <NumberInputDecrement aria-label="减少席位" />
                <NumberInputControl />
                <NumberInputIncrement aria-label="增加席位" />
              </NumberInputGroup>
            </NumberInput>
            <FieldDescription>每个席位对应一位成员。</FieldDescription>
          </Field>
        </Demo>

        <Demo title="PasswordInput" note="切换不移动光标">
          <Field name="password">
            <FieldLabel>密码</FieldLabel>
            <PasswordInput>
              <PasswordInputControl />
              <PasswordInputToggle aria-label="显示密码" />
            </PasswordInput>
            <FieldDescription>至少 8 位。</FieldDescription>
          </Field>
        </Demo>

        <Demo title="Select" note="弹出列表，支持键盘输入检索">
          <Field name="scope">
            <FieldLabel>统计口径</FieldLabel>
            <Select name="scope" defaultValue="uac">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="uac">UAC 序列</SelectItem>
                <SelectItem value="meta">Meta 序列</SelectItem>
                <SelectItem value="both">UAC + Meta</SelectItem>
              </SelectContent>
            </Select>
            <FieldDescription>决定读数与明细的数据源。</FieldDescription>
          </Field>
        </Demo>

        <Demo title="SegmentedControl" note="选项少、需要一眼看全">
          <Field name="density">
            <FieldLabel>明细视图</FieldLabel>
            <SegmentedControl name="density" defaultValue="summary">
              <SegmentedControlIndicator />
              <SegmentedControlItem value="summary">摘要</SegmentedControlItem>
              <SegmentedControlItem value="full">全量</SegmentedControlItem>
            </SegmentedControl>
          </Field>
        </Demo>
      </Section>

      <Section num="03" title="选择控件">
        <Demo title="Checkbox" note="互不依赖的多选">
          <div className="stack">
            <Field className="field-row">
              <Checkbox defaultChecked>
                <CheckboxIndicator />
              </Checkbox>
              <div>
                <FieldLabel>包含 Meta 数据</FieldLabel>
                <FieldDescription>关闭后只看 UAC。</FieldDescription>
              </div>
            </Field>
            <Field className="field-row">
              <Checkbox>
                <CheckboxIndicator />
              </Checkbox>
              <div>
                <FieldLabel>附带同比图</FieldLabel>
                <FieldDescription>颜色仅为区分年份，非优劣。</FieldDescription>
              </div>
            </Field>
          </div>
        </Demo>

        <Demo title="RadioGroup" note="箭头键在组内移动">
          <Field>
            <FieldLabel>发送频率</FieldLabel>
            <RadioGroup defaultValue="monthly">
              <label>
                <Radio value="monthly">
                  <RadioIndicator />
                </Radio>
                每月
              </label>
              <label>
                <Radio value="weekly">
                  <RadioIndicator />
                </Radio>
                每周
              </label>
              <label>
                <Radio value="off">
                  <RadioIndicator />
                </Radio>
                不发送
              </label>
            </RadioGroup>
          </Field>
        </Demo>

        <Demo title="Switch" note="立即生效的开关">
          <Field className="field-row">
            <Switch defaultChecked>
              <SwitchThumb />
            </Switch>
            <div>
              <FieldLabel>每月 1 日自动发送</FieldLabel>
              <FieldDescription>凌晨生成并邮件发送。</FieldDescription>
            </div>
          </Field>
        </Demo>

        <Demo title="Slider" note="方向键步进，PageUp 大步">
          <Field>
            <FieldLabel>图表行高</FieldLabel>
            <Slider defaultValue={40} min={0} max={100} format={(value: number) => `${value}px`}>
              <SliderValue />
              <SliderControl>
                <SliderTrack>
                  <SliderIndicator />
                  <SliderThumb aria-label="图表行高" />
                </SliderTrack>
              </SliderControl>
            </Slider>
          </Field>
        </Demo>
      </Section>

      <Section num="04" title="反馈">
        <Demo title="Progress" note="value 为 null 时是不确定态">
          <div className="stack">
            <Progress value={64}>
              <ProgressLabel>正在导出</ProgressLabel>
              <ProgressValue />
              <ProgressTrack>
                <ProgressIndicator />
              </ProgressTrack>
            </Progress>
            <Progress value={null}>
              <ProgressLabel>正在连接</ProgressLabel>
              <ProgressTrack>
                <ProgressIndicator />
              </ProgressTrack>
            </Progress>
          </div>
        </Demo>

        <Demo title="Meter" note="区间内的读数，非任务进度">
          <Meter value={72}>
            <MeterLabel>存储用量</MeterLabel>
            <MeterValue />
            <MeterTrack>
              <MeterIndicator />
            </MeterTrack>
          </Meter>
        </Demo>

        <Demo title="Tooltip" note="只放纯文本，不能放可聚焦内容">
          <div style={{ margin: 0 }}>
            花费为含税金额，
            <Tooltip>
              <TooltipTrigger className="inline-trigger">
                查看汇率来源
              </TooltipTrigger>
              <TooltipContent>中国外汇交易中心，当月 1 日中间价</TooltipContent>
            </Tooltip>
            。
          </div>
        </Demo>

        <Demo title="Toast" note="行动结果的通知">
          <div className="row">
            <Button onClick={() => toast("已保存", { description: "改动已同步。" })}>
              普通通知
            </Button>
            <Button onClick={() => toast.success("导出完成")}>成功通知</Button>
            <Button onClick={() => toast.error("导出失败", { description: "请重试。" })}>
              错误通知
            </Button>
          </div>
        </Demo>
      </Section>

      <Section num="05" title="浮层">
        <Demo title="Dialog" note="焦点被困在弹层内">
          <div className="row">
            <Dialog>
              <DialogTrigger data-variant="solid">打开弹层</DialogTrigger>
            <DialogBackdrop />
            <DialogContent>
              <DialogTitle>导出设置</DialogTitle>
              <DialogDescription>
                导出为单文件 HTML，断网也能阅读。
              </DialogDescription>
              <Field name="format">
                <FieldLabel>文件格式</FieldLabel>
                <Select name="format" defaultValue="html">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="html">单文件 HTML</SelectItem>
                    <SelectItem value="pdf">PDF</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <div className="row">
                <DialogClose>取消</DialogClose>
                <DialogClose data-variant="solid">导出</DialogClose>
              </div>
              </DialogContent>
            </Dialog>
          </div>
        </Demo>

        <Demo title="AlertDialog" note="必须明确回答">
          <div className="row">
            <AlertDialog>
              <AlertDialogTrigger data-variant="destructive">
                删除草稿
              </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogTitle>删除草稿？</AlertDialogTitle>
              <AlertDialogDescription>
                草稿与手动调整都会删除，无法恢复。
              </AlertDialogDescription>
              <AlertDialogClose>取消</AlertDialogClose>
              <AlertDialogClose
                value="confirm"
                data-variant="destructive"
                data-agent-confirm="删除草稿及全部手动调整，无法恢复"
              >
                确认删除
              </AlertDialogClose>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </Demo>

        <Demo title="Popover" note="需要互动的内容用 Popover，不用 Tooltip">
          <div className="row">
            <Popover>
              <PopoverTrigger>分享</PopoverTrigger>
              <PopoverContent>
                <PopoverTitle>分享链接</PopoverTitle>
                <PopoverDescription>持有链接的人可以查看。</PopoverDescription>
                <PopoverClose>完成</PopoverClose>
              </PopoverContent>
            </Popover>
          </div>
        </Demo>

        <Demo title="Menu" note="onAction 收集选中的命令">
          <div className="row">
            <Menu onAction={(value) => toast(`选择了：${value}`)}>
              <MenuTrigger>更多操作</MenuTrigger>
              <MenuContent>
                <MenuItem value="rename">重命名</MenuItem>
                <MenuItem value="duplicate">复制副本</MenuItem>
                <MenuItem value="archive">归档</MenuItem>
              </MenuContent>
            </Menu>
          </div>
        </Demo>
      </Section>

      <Section num="06" title="导航与内容">
        <Demo title="Tabs" note="一次只显示一个面板" full>
          <Tabs defaultValue="overview">
            <TabsList aria-label="报表视图">
              <TabsTab value="overview">概览</TabsTab>
              <TabsTab value="detail">明细</TabsTab>
              <TabsTab value="compare">同比</TabsTab>
            </TabsList>
            <TabsPanel value="overview">
              概览面板。Tab 键进入列表，左右方向键切换。
            </TabsPanel>
            <TabsPanel value="detail">
              明细面板。面板里的内容保留挂载状态。
            </TabsPanel>
            <TabsPanel value="compare">
              同比面板。颜色仅为区分年份，非优劣。
            </TabsPanel>
          </Tabs>
        </Demo>

        <Demo title="Accordion" note="标题即触发器" full>
          <Accordion aria-label="常见问题">
            <AccordionItem value="scope">
              <AccordionHeader>
                <AccordionTrigger>口径是什么？</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>注册事件，30 天归因窗口。</AccordionPanel>
            </AccordionItem>
            <AccordionItem value="boundary">
              <AccordionHeader>
                <AccordionTrigger>边界有哪些？</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>不含自然量与站内推荐。</AccordionPanel>
            </AccordionItem>
          </Accordion>
        </Demo>

        <Demo title="Data Table（新增对照 · 手搓）" note="无 Table 原语，语义化 table" full>
          <table className="data-table" aria-label="投放序列月度数据">
            <thead>
              <tr>
                <th scope="col">序列</th>
                <th scope="col" className="num">本月花费</th>
                <th scope="col" className="num">环比</th>
                <th scope="col">状态</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>UAC 序列</td>
                <td className="num">¥82,400</td>
                <td className="num">+12.4%</td>
                <td>进行中</td>
              </tr>
              <tr>
                <td>Meta 序列</td>
                <td className="num">¥64,120</td>
                <td className="num">-3.2%</td>
                <td>进行中</td>
              </tr>
              <tr>
                <td>商店优化</td>
                <td className="num">¥18,900</td>
                <td className="num">+0.8%</td>
                <td>已暂停</td>
              </tr>
            </tbody>
          </table>
          <p className="demo-note">
            ui-sdk 无 Table 原语：静态对照为语义化 table + 品牌样式手搓；
            排序、多选、虚拟滚动的可交互网格需按 APG grid 模式
            基于 @ui-sdk/core 行为（createGridFocus 等）自建。
          </p>
        </Demo>
      </Section>

      <ToastRegion>
        {() => (
          <Toast>
            <ToastTitle />
            <ToastDescription />
          </Toast>
        )}
      </ToastRegion>

      <footer className="footer">
        ui-sdk 0.1.0-beta · 品牌取自 X Wallet 月报视觉规范 · 所有控件均由 data-slot 与状态属性驱动
      </footer>
    </main>
  );
}
