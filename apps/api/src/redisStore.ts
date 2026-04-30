import { createClient, type RedisClientType } from "redis";
import { answerRecords } from "./answers.js";
import { getAnswerByIntent, normalizeMessage, resolveIntent } from "./intent.js";
import type { AnswerRecord, Intent } from "./types.js";

const KEY_PREFIX = process.env.REDIS_KEY_PREFIX ?? "lhredis";
const ANSWER_PREFIX = `${KEY_PREFIX}:answer`;
const ALIAS_PREFIX = `${KEY_PREFIX}:alias`;

export interface AnswerStore {
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  isReady(): boolean;
  seed(): Promise<void>;
  findAnswer(message: string): Promise<AnswerRecord>;
}

export class RedisAnswerStore implements AnswerStore {
  private readonly url: string;
  private client: RedisClientType | null = null;
  private ready = false;

  constructor(url = process.env.REDIS_URL ?? "redis://localhost:6379") {
    this.url = url;
  }

  async connect(): Promise<void> {
    if (this.client?.isOpen) {
      return;
    }

    this.client = createClient({
      url: this.url,
      socket: {
        connectTimeout: Number(process.env.REDIS_CONNECT_TIMEOUT_MS ?? 2000),
        reconnectStrategy: (retries) => Math.min(retries * 100, 1000)
      }
    });

    this.client.on("error", (error) => {
      this.ready = false;
      console.warn("Redis connection error:", error.message);
    });

    await this.client.connect();
    this.ready = true;
  }

  async disconnect(): Promise<void> {
    if (this.client?.isOpen) {
      await this.client.quit();
    }
    this.ready = false;
  }

  isReady(): boolean {
    return this.ready && Boolean(this.client?.isReady);
  }

  async seed(): Promise<void> {
    if (!this.client?.isOpen) {
      throw new Error("Redis client is not connected");
    }

    const pipeline = this.client.multi();

    for (const record of answerRecords) {
      pipeline.set(`${ANSWER_PREFIX}:${record.intent}`, JSON.stringify(record));
      for (const alias of [record.title, ...record.aliases]) {
        pipeline.set(`${ALIAS_PREFIX}:${normalizeMessage(alias)}`, record.intent);
      }
    }

    await pipeline.exec();
  }

  async findAnswer(message: string): Promise<AnswerRecord> {
    if (!this.client?.isOpen) {
      return getAnswerByIntent(resolveIntent(message));
    }

    const normalized = normalizeMessage(message);
    const intent = normalized ? await this.client.get(`${ALIAS_PREFIX}:${normalized}`) : null;
    const resolvedIntent = (intent as Intent | null) ?? resolveIntent(message);
    const rawAnswer = await this.client.get(`${ANSWER_PREFIX}:${resolvedIntent}`);

    if (!rawAnswer) {
      return getAnswerByIntent(resolvedIntent);
    }

    return JSON.parse(rawAnswer) as AnswerRecord;
  }
}

export class MemoryAnswerStore implements AnswerStore {
  async connect(): Promise<void> {}

  async disconnect(): Promise<void> {}

  isReady(): boolean {
    return false;
  }

  async seed(): Promise<void> {}

  async findAnswer(message: string): Promise<AnswerRecord> {
    return getAnswerByIntent(resolveIntent(message));
  }
}

export async function createAnswerStore(): Promise<AnswerStore> {
  const store = new RedisAnswerStore();

  try {
    await store.connect();
    await store.seed();
    console.info("Redis answer store connected and seeded");
    return store;
  } catch (error) {
    console.warn("Falling back to in-memory answer store:", error instanceof Error ? error.message : error);
    return new MemoryAnswerStore();
  }
}
