import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "./App";

const fetchMock = vi.fn();

globalThis.fetch = fetchMock;

afterEach(() => {
  cleanup();
  fetchMock.mockReset();
});

describe("App", () => {
  it("renders the co-branded assistant", async () => {
    fetchMock.mockResolvedValueOnce({
      json: async () => ({ prompts: ["Flight status", "Redis partnership"] })
    });

    render(<App />);

    expect(screen.getByRole("heading", { name: "Elisa" })).toBeInTheDocument();
    expect(screen.getByAltText("Redis")).toBeInTheDocument();
    expect(screen.getByAltText("Lufthansa")).toBeInTheDocument();

    await waitFor(() => expect(screen.getByRole("button", { name: "Flight status" })).toBeInTheDocument());
  });

  it("sends a quick reply and renders the assistant answer", async () => {
    fetchMock
      .mockResolvedValueOnce({
        json: async () => ({ prompts: ["Flight status"] })
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          sessionId: "session-1",
          reply: "LH 401 is on time.",
          matchedIntent: "flight_status",
          suggestions: ["Check-in"]
        })
      });

    render(<App />);
    await userEvent.click(await screen.findByRole("button", { name: "Flight status" }));

    expect(await screen.findByText("LH 401 is on time.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Check-in" })).toBeInTheDocument();
  });

  it("restarts the transcript", async () => {
    fetchMock
      .mockResolvedValueOnce({
        json: async () => ({ prompts: ["Flight status"] })
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          sessionId: "session-1",
          reply: "LH 401 is on time.",
          matchedIntent: "flight_status",
          suggestions: ["Check-in"]
        })
      });

    render(<App />);
    await userEvent.click(await screen.findByRole("button", { name: "Flight status" }));
    expect(await screen.findByText("LH 401 is on time.")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Restart chat" }));
    expect(screen.queryByText("LH 401 is on time.")).not.toBeInTheDocument();
    expect(screen.getByText(/Hello, I am Elisa/)).toBeInTheDocument();
  });
});
