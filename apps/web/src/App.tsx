import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { Bot, CircleHelp, Plane, RotateCcw, Send, Sparkles } from "lucide-react";
import type { ChatResponse, Message } from "./types";

const defaultPrompts = [
  "Flight status",
  "Baggage allowance",
  "Check-in",
  "Rebooking",
  "Refunds",
  "Delays and cancellations",
  "Travel ID",
  "Redis partnership"
];

const welcomeMessage: Message = {
  id: "welcome",
  role: "assistant",
  text:
    "Hello, I am Elisa for this Redis x Lufthansa demo. I can help with flight status, baggage, check-in, rebooking, refunds, delays, Travel ID, seats, airport help, and how Redis powers these fixed answers."
};

function makeId(prefix: string) {
  return `${prefix}-${crypto.randomUUID()}`;
}

async function sendMessage(message: string, sessionId?: string): Promise<ChatResponse> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, sessionId })
  });

  if (!response.ok) {
    throw new Error("The assistant is temporarily unavailable.");
  }

  return response.json() as Promise<ChatResponse>;
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([welcomeMessage]);
  const [prompts, setPrompts] = useState(defaultPrompts);
  const [suggestions, setSuggestions] = useState(defaultPrompts.slice(0, 4));
  const [input, setInput] = useState("");
  const [sessionId, setSessionId] = useState<string>();
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState<string>();
  const transcriptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/prompts")
      .then((response) => response.json())
      .then((data: { prompts?: string[] }) => {
        if (data.prompts?.length) {
          setPrompts(data.prompts);
          setSuggestions(data.prompts.slice(0, 4));
        }
      })
      .catch(() => setPrompts(defaultPrompts));
  }, []);

  useEffect(() => {
    const transcript = transcriptRef.current;
    if (!transcript) {
      return;
    }

    if (typeof transcript.scrollTo === "function") {
      transcript.scrollTo({
        top: transcript.scrollHeight,
        behavior: "smooth"
      });
      return;
    }

    transcript.scrollTop = transcript.scrollHeight;
  }, [messages, isTyping]);

  const latestIntent = useMemo(() => {
    return [...messages].reverse().find((message) => message.intent)?.intent;
  }, [messages]);

  async function handleSend(nextMessage = input) {
    const trimmed = nextMessage.trim();
    if (!trimmed || isTyping) {
      return;
    }

    setError(undefined);
    setInput("");
    setMessages((current) => [...current, { id: makeId("user"), role: "user", text: trimmed }]);
    setIsTyping(true);

    try {
      const response = await sendMessage(trimmed, sessionId);
      setSessionId(response.sessionId);
      setMessages((current) => [
        ...current,
        {
          id: makeId("assistant"),
          role: "assistant",
          text: response.reply,
          intent: response.matchedIntent
        }
      ]);
      setSuggestions(response.suggestions.length ? response.suggestions : prompts.slice(0, 4));
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "The assistant is temporarily unavailable.");
    } finally {
      setIsTyping(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void handleSend();
  }

  function restartChat() {
    setMessages([welcomeMessage]);
    setSuggestions(prompts.slice(0, 4));
    setSessionId(undefined);
    setInput("");
    setError(undefined);
  }

  return (
    <main className="app-shell">
      <section className="chat-frame" aria-label="Redis Lufthansa chatbot">
        <header className="brand-header">
          <div className="brand-lockup" aria-label="Redis and Lufthansa">
            <img src="/logos/redis-logo.svg" alt="Redis" className="redis-logo" />
            <span className="brand-divider" aria-hidden="true" />
            <img src="/logos/lufthansa-logo.svg" alt="Lufthansa" className="lufthansa-logo" />
          </div>
          <button className="icon-button" type="button" onClick={restartChat} aria-label="Restart chat" title="Restart chat">
            <RotateCcw size={18} />
          </button>
        </header>

        <div className="assistant-hero">
          <div className="assistant-mark" aria-hidden="true">
            <Plane size={24} />
          </div>
          <div>
            <p className="eyebrow">Digital assistant</p>
            <h1>Elisa</h1>
            <p className="status-line">
              <span className="status-dot" aria-hidden="true" />
              Redis-backed fixed answers
            </p>
          </div>
          <div className="intent-pill">
            <Sparkles size={15} />
            {latestIntent ? latestIntent.replaceAll("_", " ") : "ready"}
          </div>
        </div>

        <div className="conversation" ref={transcriptRef}>
          {messages.map((message) => (
            <article key={message.id} className={`message-row ${message.role}`}>
              {message.role === "assistant" ? (
                <div className="avatar" aria-hidden="true">
                  <Bot size={17} />
                </div>
              ) : null}
              <div className="bubble">
                <p>{message.text}</p>
              </div>
            </article>
          ))}

          {isTyping ? (
            <div className="message-row assistant">
              <div className="avatar" aria-hidden="true">
                <Bot size={17} />
              </div>
              <div className="bubble typing" aria-label="Elisa is typing">
                <span />
                <span />
                <span />
              </div>
            </div>
          ) : null}
        </div>

        <div className="quick-replies" aria-label="Suggested topics">
          {suggestions.map((suggestion) => (
            <button key={suggestion} type="button" onClick={() => void handleSend(suggestion)} disabled={isTyping}>
              {suggestion}
            </button>
          ))}
        </div>

        {error ? (
          <div className="error-banner" role="alert">
            <CircleHelp size={16} />
            {error}
          </div>
        ) : null}

        <form className="composer" onSubmit={handleSubmit}>
          <label htmlFor="chat-input" className="sr-only">
            Ask Elisa
          </label>
          <input
            id="chat-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about your trip"
            autoComplete="off"
          />
          <button className="send-button" type="submit" disabled={!input.trim() || isTyping} aria-label="Send message">
            <Send size={18} />
          </button>
        </form>
      </section>
    </main>
  );
}
