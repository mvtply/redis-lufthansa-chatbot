export interface ChatResponse {
  sessionId: string;
  reply: string;
  matchedIntent: string;
  suggestions: string[];
}

export interface Message {
  id: string;
  role: "assistant" | "user";
  text: string;
  intent?: string;
}
