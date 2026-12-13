import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTurnstile } from "@/hooks/use-turnstile";
import {
  contactSchema,
  formatMissingFields,
  type ContactFields,
} from "@/lib/integrations/contact";

type SendState = "idle" | "sending" | "sent" | "failed";

const SENT_MESSAGE_MS = 6000;
const FIELD_ORDER = ["name", "email", "message"] as const;

const sendStateMessages: Record<SendState, string> = {
  idle: "",
  sending: "Sending…",
  sent: "Message sent, I'll get back to you soon!",
  failed: "Something went wrong. Try again?",
};

export function useContactForm() {
  const form = useForm<ContactFields>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  });
  const [sendState, setSendState] = useState<SendState>("idle");
  const { containerRef, isChallengeShown, readToken, resetToken } =
    useTurnstile();

  useEffect(() => {
    if (sendState !== "sent") return;

    const clearTimer = setTimeout(() => setSendState("idle"), SENT_MESSAGE_MS);

    return () => clearTimeout(clearTimer);
  }, [sendState]);

  const sendMessage = async (fields: ContactFields) => {
    setSendState("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, token: readToken() }),
      });
      if (!response.ok) throw new Error("Contact request failed");

      form.reset();
      setSendState("sent");
    } catch {
      setSendState("failed");
    } finally {
      resetToken();
    }
  };

  const { errors, isSubmitting } = form.formState;
  const missingParts = FIELD_ORDER.flatMap((fieldName) => {
    const fieldMessage = errors[fieldName]?.message;

    return fieldMessage ? [fieldMessage] : [];
  });
  const hasMissingFields = missingParts.length > 0;
  const statusMessage = hasMissingFields
    ? formatMissingFields(missingParts)
    : sendStateMessages[sendState];
  const statusTone =
    hasMissingFields || sendState === "failed" ? "error" : sendState;

  return {
    form,
    handleSubmit: form.handleSubmit(sendMessage, () => setSendState("idle")),
    isSubmitting,
    statusMessage,
    statusTone,
    isChallengeShown,
    turnstileRef: containerRef,
  };
}
