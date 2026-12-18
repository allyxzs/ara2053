import { test } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/servidor.ts";

test("health, demo and POST endpoints", async () => {
  const server = createApp();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address() as { port: number };
  const base = `http://127.0.0.1:${addr.port}`;
  try {
    const health = await (await fetch(`${base}/api/health`)).json() as any;
    assert.equal(health.ok, true); assert.equal(health.agente, "ara2053"); assert.equal(health.porta, 20530);
    const demo = await (await fetch(`${base}/api/demo`)).json() as any;
    assert.equal(demo.count, 6);
    const posted = await (await fetch(`${base}/api/simulate`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: [{ name: "x", uptime_pct: 1, cycle_time_s: 2, defect_pct: 3 }] }),
    })).json() as any;
    assert.equal(posted.count, 1);
    const page = await (await fetch(`${base}/`)).text();
    assert.ok(page.includes("localStorage"));
  } finally {
    server.close();
  }
});
