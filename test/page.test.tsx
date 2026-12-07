import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createAgent } from "@ui-sdk/react/agent";
import { expect, test } from "vitest";
import Home from "../app/(ui-sdk)/page";

let approve = false;
const agent = createAgent({ allow: (step) => !step.confirm || approve });

test("an agent can find and change every control", async () => {
  render(<Home />);

  const components = agent
    .snapshot()
    .filter(
      (entry) =>
        !entry.offPage &&
        entry.component !== "more" &&
        entry.component !== "closed",
    );

  for (const entry of components) {
    expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  }

  const labels = components.map((entry) => entry.label);
  for (const label of [
    "项目名称",
    "统计口径",
    "明细视图",
    "图表行高",
    "包含 Meta 数据",
    "每月 1 日自动发送",
    "打开弹层",
  ]) {
    expect(labels, `${label} is missing from the snapshot`).toContain(label);
  }

  const result = await agent.act({
    steps: [
      { ref: "项目名称", action: "setValue", args: ["Atlas"] },
      { ref: "统计口径", action: "setValue", args: ["meta"] },
      { ref: "图表行高", action: "setValue", args: [70] },
    ],
  });
  expect(result.ok, result.error?.message).toBe(true);
  expect(screen.getByLabelText<HTMLInputElement>("项目名称").value).toBe("Atlas");
  expect(
    screen.getByRole("combobox", { name: "统计口径" }).textContent,
  ).toContain("Meta 序列");
  expect(
    screen.getByRole("slider", { name: "图表行高" }).getAttribute("aria-valuetext"),
  ).toBe("70px");
});

test("Space toggles the switch and the checkbox", async () => {
  const user = userEvent.setup();
  render(<Home />);

  const toggle = screen.getByRole("switch", { name: "每月 1 日自动发送" });
  expect(toggle.getAttribute("aria-checked")).toBe("true");
  toggle.focus();
  await user.keyboard(" ");
  expect(toggle.getAttribute("aria-checked")).toBe("false");

  const checkbox = screen.getByRole("checkbox", { name: "包含 Meta 数据" });
  checkbox.focus();
  await user.keyboard(" ");
  expect(checkbox.getAttribute("aria-checked")).toBe("false");
});

test("the dialog opens, names itself, and returns focus on cancel", async () => {
  const user = userEvent.setup();
  render(<Home />);

  const trigger = screen.getByRole("button", { name: "打开弹层" });
  await user.click(trigger);

  const dialog = await screen.findByRole("dialog", { name: "导出设置" });
  const cancel = within(dialog).getByRole("button", { name: "取消" });
  await user.click(cancel);

  await expect.poll(() => trigger.hasAttribute("data-open")).toBe(false);
  await expect.poll(() => document.activeElement === trigger).toBe(true);
});

test("an agent cannot delete the draft without a person", async () => {
  render(<Home />);

  const remove = {
    steps: [{ ref: "删除草稿", action: "press", args: ["确认删除"] }],
  };

  approve = false;
  expect((await agent.act(remove)).ok).toBe(false);

  approve = true;
  expect((await agent.act(remove)).ok).toBe(true);
});

test("the data table renders the campaign rows", () => {
  render(<Home />);

  const table = screen.getByRole("table", { name: "投放序列月度数据" });
  expect(within(table).getAllByRole("row")).toHaveLength(4);
  expect(within(table).getByText("UAC 序列")).toBeTruthy();
  expect(within(table).getByText("¥82,400")).toBeTruthy();
  expect(within(table).getByText("已暂停")).toBeTruthy();
});
