import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "SLA可用性计算";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "sla_calc",
    description: "SLA可用性计算：按参数精确计算，返回详细结果。",
    parameters: {"nines":{"type":"number","description":"可用性9的个数（3/4/5），默认3"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const r2 = (x) => Math.round(x * 100) / 100;
  const nines = Number(a.nines || 3);
  const pct = 1 - Math.pow(10, -nines);
  const downtimePerYear = 365 * 24 * 60 * (1 - pct);
  const downtimePerMonth = 30 * 24 * 60 * (1 - pct);
  return { output: { nines: nines, availability_pct: r2(pct * 100), downtime_per_year_min: r2(downtimePerYear), downtime_per_month_min: r2(downtimePerMonth), note: "可用性：99.9%(3个9)每年≤8.76小时、99.99%(4个9)每年≤52.6分钟、99.999%(5个9)每年≤5.26分钟。" } };
})(args),
  }));
}

export { apply, inject, name };
