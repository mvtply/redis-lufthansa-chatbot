export type Intent =
  | "flight_status"
  | "baggage"
  | "check_in"
  | "rebooking"
  | "refunds"
  | "delays"
  | "travel_id"
  | "seat_selection"
  | "airport_help"
  | "redis_partnership"
  | "live_agent"
  | "fallback";

export interface AnswerRecord {
  intent: Intent;
  title: string;
  answer: string;
  aliases: string[];
  suggestions: string[];
}

export interface ChatResponse {
  sessionId: string;
  reply: string;
  matchedIntent: Intent;
  suggestions: string[];
}
