import * as z from "zod/mini";

// Field messages become the missing-information dialogue in the contact form.
export const contactErrors = {
  name: "name",
  email: "email",
  message: "message",
};

// Share contact validation between the browser form and server endpoint.
export const contactSchema = z.object({
  name: z
    .string()
    .check(
      z.trim(),
      z.minLength(1, contactErrors.name),
      z.maxLength(100, contactErrors.name),
    ),
  email: z
    .email(contactErrors.email)
    .check(z.maxLength(254, contactErrors.email)),
  message: z
    .string()
    .check(
      z.minLength(5, contactErrors.message),
      z.maxLength(5000, contactErrors.message),
    ),
});

export type ContactFields = z.infer<typeof contactSchema>;

export const formatMissingFields = (missingParts: string[]) => {
  const joinedParts =
    missingParts.length < 3
      ? missingParts.join(" and ")
      : `${missingParts.slice(0, -1).join(", ")}, and ${missingParts.at(-1)}`;

  return `Hold on, I still need ${joinedParts}!`;
};
