import crypto from "node:crypto";
import cors from "cors";
import express from "express";
import { starterPrompts } from "./answers.js";
import type { AnswerStore } from "./redisStore.js";
import { createAnswerStore } from "./redisStore.js";
import type { ChatResponse } from "./types.js";

interface ChatRequest {
  sessionId?: string;
  message?: string;
}

export interface ServerOptions {
  store?: AnswerStore;
}

export async function createApp(options: ServerOptions = {}) {
  const store = options.store ?? (await createAnswerStore());
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      redisReady: store.isReady(),
      service: "redis-lufthansa-chatbot-api"
    });
  });

  app.get("/api/prompts", (_req, res) => {
    res.json({ prompts: starterPrompts });
  });

  app.post("/api/chat", async (req, res) => {
    const body = req.body as ChatRequest;
    const message = body.message?.trim();

    if (!message) {
      res.status(400).json({ error: "message is required" });
      return;
    }

    const answer = await store.findAnswer(message);
    const payload: ChatResponse = {
      sessionId: body.sessionId || crypto.randomUUID(),
      reply: answer.answer,
      matchedIntent: answer.intent,
      suggestions: answer.suggestions
    };

    res.json(payload);
  });

  app.locals.answerStore = store;

  return app;
}
