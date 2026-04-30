import { EventEmitter } from "node:events";
import type { Express } from "express";
import httpMocks from "node-mocks-http";
import { describe, expect, it } from "vitest";
import { createApp } from "../server.js";
import { MemoryAnswerStore } from "../redisStore.js";

async function invoke(app: Express, options: { method: string; url: string; body?: unknown }) {
  const req = httpMocks.createRequest({
    method: options.method,
    url: options.url,
    headers: {
      "content-type": "application/json"
    },
    body: options.body
  });
  const res = httpMocks.createResponse({ eventEmitter: EventEmitter });

  await new Promise<void>((resolve) => {
    res.on("end", resolve);
    app.handle(req, res);
  });

  return {
    status: res.statusCode,
    body: res._getJSONData()
  };
}

describe("api server", () => {
  it("returns health status", async () => {
    const app = await createApp({ store: new MemoryAnswerStore() });
    const response = await invoke(app, { method: "GET", url: "/api/health" });

    expect(response.status).toBe(200);
    expect(response.body.ok).toBe(true);
    expect(response.body.redisReady).toBe(false);
  });

  it("returns starter prompts", async () => {
    const app = await createApp({ store: new MemoryAnswerStore() });
    const response = await invoke(app, { method: "GET", url: "/api/prompts" });

    expect(response.status).toBe(200);
    expect(response.body.prompts).toContain("Flight status");
    expect(response.body.prompts).toContain("Redis partnership");
  });

  it("answers a chat request deterministically", async () => {
    const app = await createApp({ store: new MemoryAnswerStore() });
    const response = await invoke(app, { method: "POST", url: "/api/chat", body: { message: "check in" } });

    expect(response.status).toBe(200);
    expect(response.body.matchedIntent).toBe("check_in");
    expect(response.body.reply).toContain("Online check-in");
    expect(response.body.suggestions).toContain("Travel ID");
  });

  it("rejects empty messages", async () => {
    const app = await createApp({ store: new MemoryAnswerStore() });
    const response = await invoke(app, { method: "POST", url: "/api/chat", body: { message: "" } });

    expect(response.status).toBe(400);
  });
});
