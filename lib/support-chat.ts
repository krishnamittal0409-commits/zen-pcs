// lib/support-chat.ts
// Multi-turn support ticket chat parser & serializer stored inside support_tickets.message

export interface TicketChatMessage {
  sender: "customer" | "admin";
  author: string;
  text: string;
  timestamp: string;
}

const CHAT_PREFIX = "[ZEN_CHAT_V1]";

export function parseTicketThread(
  rawMessage: string = "",
  customerName: string = "Customer",
  createdAt: string = new Date().toISOString()
): TicketChatMessage[] {
  const trimmed = (rawMessage || "").trim();
  if (trimmed.startsWith(CHAT_PREFIX)) {
    try {
      const jsonPart = trimmed.slice(CHAT_PREFIX.length).trim();
      const parsed = JSON.parse(jsonPart);
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (m) => m && typeof m.text === "string" && (m.sender === "customer" || m.sender === "admin")
        );
      }
    } catch {
      // Fallback to single message if malformed
    }
  }

  return trimmed
    ? [
        {
          sender: "customer",
          author: customerName || "Customer",
          text: trimmed,
          timestamp: createdAt,
        },
      ]
    : [];
}

export function serializeTicketThread(messages: TicketChatMessage[]): string {
  return `${CHAT_PREFIX}${JSON.stringify(messages)}`;
}

export function appendTicketMessage(
  rawMessage: string,
  customerName: string,
  createdAt: string,
  newMsg: { sender: "customer" | "admin"; author: string; text: string }
): string {
  const existing = parseTicketThread(rawMessage, customerName, createdAt);
  const updated: TicketChatMessage[] = [
    ...existing,
    {
      sender: newMsg.sender,
      author: newMsg.author,
      text: newMsg.text.trim(),
      timestamp: new Date().toISOString(),
    },
  ];
  return serializeTicketThread(updated);
}

export function getLatestAdminReply(
  rawMessage: string,
  customerName: string,
  createdAt: string
): TicketChatMessage | null {
  const thread = parseTicketThread(rawMessage, customerName, createdAt);
  for (let i = thread.length - 1; i >= 0; i--) {
    if (thread[i].sender === "admin") {
      return thread[i];
    }
  }
  return null;
}

export function getLatestMessagePreview(
  rawMessage: string,
  customerName: string,
  createdAt: string
): string {
  const thread = parseTicketThread(rawMessage, customerName, createdAt);
  const last = thread[thread.length - 1];
  return last ? last.text : "";
}
