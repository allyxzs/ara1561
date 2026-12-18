import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildContract, demoInput, demoResult, ContractError } from "../src/core.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("demo contract", () => {
  const r = demoResult();
  assert.equal(r.items.length, 9);
  assert.equal(r.kpis[0].value, "89%");
  assert.ok(r.document.includes("SERVICE CONTRACT (DRAFT)"));
  assert.ok(r.document.includes("not legal advice"));
  assert.ok(r.summary.includes("governing_law"));
});
test("trilingual document", () => {
  const pt = buildContract({ ...demoInput(), language: "pt" });
  assert.ok(pt.document.includes("CONTRATO DE PRESTAÇÃO"));
  const es = buildContract({ ...demoInput(), language: "es" });
  assert.ok(es.document.includes("CONTRATO DE PRESTACIÓN"));
});
test("schedule sums to fee", () => {
  const r = demoResult() as any;
  const total = r.details.schedule.reduce((s: number, m: any) => s + m.amount, 0);
  assert.equal(total, 4800);
});
test("warnings", () => {
  const r = buildContract({ ...demoInput(), revisions_included: 99, ip_transfer: "immediate" });
  assert.ok(r.actions.includes("cap_revisions"));
  assert.ok(r.actions.includes("ip_after_payment"));
});
test("errors", () => {
  assert.throws(() => buildContract({ fee: 0 }), ContractError);
  assert.throws(() => buildContract({ ...demoInput(), milestones: [{ label: "x", pct: 10 }] }), ContractError);
  assert.throws(() => buildContract({ ...demoInput(), end_date: "2020-01-01" }), ContractError);
});
test("example file and chart", () => {
  const raw = JSON.parse(readFileSync(new URL("../exemplo/contrato.json", import.meta.url), "utf-8"));
  assert.equal(buildContract(raw).items.length, 9);
  assert.equal(gerarGrafico(), gerarGrafico());
  assert.ok(gerarGrafico().includes("Signing"));
});
