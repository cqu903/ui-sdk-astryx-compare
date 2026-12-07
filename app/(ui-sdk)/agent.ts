"use client";

import { createAgent, registerTools } from "@ui-sdk/react/agent";

const agent = createAgent({
  allow: (step) =>
    !step.confirm ||
    window.confirm(`代理请求执行：${step.confirm}\n\n允许这次操作吗？`),
});

if (typeof document !== "undefined") {
  registerTools(agent, { allow: () => true });
}

export { agent };
