import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
import { demoInput } from "../src/core.ts";

test("health, demo, build, bad json", async () => {
  const server = criarServidor();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const port = (server.address() as any).port;
  try {
    const h = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json() as any;
    assert.equal(h.porta, 15610);
    const d = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json() as any;
    assert.ok(d.document.includes("DRAFT"));
    const ok = await fetch(`http://127.0.0.1:${port}/api/build`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify(demoInput()),
    });
    assert.equal(ok.status, 200);
    const bad = await fetch(`http://127.0.0.1:${port}/api/build`, { method: "POST", body: "{bad" });
    assert.equal(bad.status, 400);
  } finally { server.close(); }
});
