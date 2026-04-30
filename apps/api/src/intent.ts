import { answerRecords } from "./answers.js";
import type { AnswerRecord, Intent } from "./types.js";

export function normalizeMessage(message: string): string {
  return message
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function resolveIntent(message: string): Intent {
  const normalized = normalizeMessage(message);

  if (!normalized) {
    return "fallback";
  }

  const exactRecord = answerRecords.find((record) =>
    [record.title, ...record.aliases].some((alias) => normalizeMessage(alias) === normalized)
  );

  if (exactRecord) {
    return exactRecord.intent;
  }

  const fuzzyRecord = answerRecords.find((record) =>
    [record.title, ...record.aliases].some((alias) => {
      const normalizedAlias = normalizeMessage(alias);
      return normalized.includes(normalizedAlias) || normalizedAlias.includes(normalized);
    })
  );

  return fuzzyRecord?.intent ?? "fallback";
}

export function getAnswerByIntent(intent: Intent): AnswerRecord {
  return answerRecords.find((record) => record.intent === intent) ?? answerRecords[answerRecords.length - 1];
}
