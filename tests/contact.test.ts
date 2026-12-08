import { expect, test } from "bun:test";
import { contactSchema } from "../src/lib/integrations/contact";

test("contact schema accepts a valid message", () => {
  const fields = {
    name: " Ana ",
    email: "ana@example.com",
    message: "Hello there!",
  };
  expect(contactSchema.safeParse(fields).success).toBe(true);
});

test("contact schema rejects bad input", () => {
  for (const fields of [
    { name: "  ", email: "ana@example.com", message: "Hello there!" },
    { name: "Ana", email: "not-an-email", message: "Hello there!" },
    { name: "Ana", email: "ana@example.com", message: "short" },
    null,
  ]) {
    expect(contactSchema.safeParse(fields).success).toBe(false);
  }
});
