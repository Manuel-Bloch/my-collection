import { randomUUID } from "node:crypto";
import type { ContactMessage, ContactMessageInput } from "../src/lib/messages";

export type { ContactMessage, ContactMessageInput } from "../src/lib/messages";

const messages: ContactMessage[] = [];

export function addMessage(input: ContactMessageInput): ContactMessage {
  const savedMessage: ContactMessage = {
    ...input,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
  };

  messages.push(savedMessage);
  return savedMessage;
}

export function loadMessages(): ContactMessage[] {
  return [...messages];
}
