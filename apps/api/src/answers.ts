import type { AnswerRecord } from "./types.js";

export const answerRecords: AnswerRecord[] = [
  {
    intent: "flight_status",
    title: "Flight status",
    answer:
      "I can help you check a Lufthansa flight status. Enter a route, flight number, or airport pair in the real service. For this demo, LH 401 from New York JFK to Frankfurt is shown as on time with boarding at gate B24.",
    aliases: ["flight status", "is my flight on time", "track flight", "lh 401", "departure", "arrival"],
    suggestions: ["Baggage allowance", "Check-in", "Delays and cancellations"]
  },
  {
    intent: "baggage",
    title: "Baggage allowance",
    answer:
      "Most Lufthansa fares include at least one carry-on item. Checked baggage depends on route, cabin, and fare. For this mock assistant, Economy includes one 8 kg carry-on and one checked bag up to 23 kg on long-haul flights.",
    aliases: ["baggage", "bags", "luggage", "carry on", "checked bag", "bag allowance"],
    suggestions: ["Delayed baggage", "Seat selection", "Airport help"]
  },
  {
    intent: "check_in",
    title: "Check-in",
    answer:
      "Online check-in normally opens 23 hours before departure. You can check in with your booking code, ticket number, or Travel ID. Boarding passes can be saved digitally or printed at the airport.",
    aliases: ["check in", "online check-in", "boarding pass", "boarding", "checkin"],
    suggestions: ["Flight status", "Seat selection", "Travel ID"]
  },
  {
    intent: "rebooking",
    title: "Rebooking",
    answer:
      "Rebooking rules depend on the fare conditions and disruption status. In this demo, flexible tickets can be changed without a change fee, while Basic fares may require a fare difference.",
    aliases: ["rebook", "change flight", "change my flight", "change booking", "new flight", "reschedule"],
    suggestions: ["Refunds", "Delays and cancellations", "Live agent"]
  },
  {
    intent: "refunds",
    title: "Refunds",
    answer:
      "Refund eligibility depends on ticket type, unused taxes and fees, and operational disruptions. For this mock flow, refundable fares can be submitted online and processing usually appears in the original payment method.",
    aliases: ["refund", "money back", "cancel ticket", "reimbursement"],
    suggestions: ["Rebooking", "Delays and cancellations", "Live agent"]
  },
  {
    intent: "delays",
    title: "Delays and cancellations",
    answer:
      "If Lufthansa changes or cancels a flight, the assistant can show self-service options such as alternative flights, refund requests, and baggage guidance. For this demo, disruption help is available through the rebooking flow.",
    aliases: ["delay", "delayed", "cancelled", "canceled", "cancellation", "disruption"],
    suggestions: ["Rebooking", "Refunds", "Flight status"]
  },
  {
    intent: "travel_id",
    title: "Travel ID",
    answer:
      "Travel ID is the Lufthansa Group profile used for bookings, check-in, preferences, and account services. You can use it to keep passenger details and payment preferences ready for future trips.",
    aliases: ["travel id", "profile", "account", "login", "miles and more"],
    suggestions: ["Check-in", "Flight status", "Redis partnership"]
  },
  {
    intent: "seat_selection",
    title: "Seat selection",
    answer:
      "Seat selection is available during booking, through Manage Booking, or during check-in. Fees and free options depend on fare, route, status, and seat type.",
    aliases: ["seat", "seat selection", "choose seat", "extra legroom", "window seat"],
    suggestions: ["Check-in", "Baggage allowance", "Airport help"]
  },
  {
    intent: "airport_help",
    title: "Airport help",
    answer:
      "For airport help, use the flight status and check-in options first. The assistant can guide you to terminal, gate, baggage, and service counter information when live airport data is connected.",
    aliases: ["airport", "which gate", "terminal", "counter", "lounges", "lounge"],
    suggestions: ["Flight status", "Check-in", "Baggage allowance"]
  },
  {
    intent: "redis_partnership",
    title: "Redis partnership",
    answer:
      "This demo uses Redis as the fast mock answer database behind the Lufthansa-style assistant. Intent aliases and fixed answers are seeded into Redis with clear namespaced keys for predictable support flows.",
    aliases: ["redis", "partnership", "how does redis help", "database", "mock db"],
    suggestions: ["Flight status", "Travel ID", "Live agent"]
  },
  {
    intent: "live_agent",
    title: "Live agent",
    answer:
      "I can connect you with a service colleague in a production assistant. In this demo, I can only show the fixed support answers from Redis.",
    aliases: ["agent", "human", "representative", "customer service", "contact support", "help me"],
    suggestions: ["Rebooking", "Refunds", "Flight status"]
  },
  {
    intent: "fallback",
    title: "Try another topic",
    answer:
      "I did not find an exact match in the demo answer set. Try flight status, baggage, check-in, rebooking, refunds, delays, Travel ID, seats, airport help, or Redis partnership.",
    aliases: [],
    suggestions: ["Flight status", "Baggage allowance", "Check-in"]
  }
];

export const starterPrompts = [
  "Flight status",
  "Baggage allowance",
  "Check-in",
  "Rebooking",
  "Refunds",
  "Delays and cancellations",
  "Travel ID",
  "Redis partnership"
];
