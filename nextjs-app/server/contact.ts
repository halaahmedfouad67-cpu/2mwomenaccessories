import "server-only";
import type { DatabaseSync } from "node:sqlite";
import { getDb } from "@/lib/db";
import type { ContactInput } from "@/lib/validators";

export function saveContactMessage(input: ContactInput, db: DatabaseSync = getDb()) {
  db.prepare("INSERT INTO contact_messages (name, phone, email, subject, message) VALUES (?, ?, ?, ?, ?)").run(
    input.name, input.phone || null, input.email || null, input.subject, input.message,
  );
}
