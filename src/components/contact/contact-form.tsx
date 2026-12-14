import { useState, type ReactNode } from "react";
import { useContactForm } from "@/hooks/use-contact-form";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { IconLoader, IconSend } from "@tabler/icons-react";

const fieldClassName =
  "w-full min-w-0 rounded-lg border border-border bg-card/60 px-4 transition-colors duration-300 ease-smooth outline-none placeholder:text-muted-foreground/60 focus:border-muted-foreground aria-invalid:border-destructive";

export function ContactForm({ children }: { children: ReactNode }) {
  const {
    form,
    handleSubmit,
    isSubmitting,
    response,
    isChallengeShown,
    turnstileRef,
  } = useContactForm();
  const { errors } = form.formState;
  const [displayedResponse, setDisplayedResponse] = useState(response);

  if (response && response.text !== displayedResponse?.text)
    setDisplayedResponse(response);

  return (
    <>
      <form
        noValidate
        onSubmit={handleSubmit}
        className="grid grid-cols-2 gap-4"
      >
        <label htmlFor="contact-name" className="sr-only">
          Name
        </label>
        <input
          id="contact-name"
          autoComplete="name"
          placeholder="Name"
          aria-invalid={Boolean(errors.name)}
          className={cn("h-10", fieldClassName)}
          {...form.register("name")}
        />
        <label htmlFor="contact-email" className="sr-only">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          placeholder="Email"
          aria-invalid={Boolean(errors.email)}
          className={cn("h-10", fieldClassName)}
          {...form.register("email")}
        />
        <label htmlFor="contact-message" className="sr-only">
          Message
        </label>
        <textarea
          id="contact-message"
          placeholder="Enter Your Message"
          aria-invalid={Boolean(errors.message)}
          className={cn(
            "col-span-full h-32 resize-none py-2 lg:h-24",
            fieldClassName,
          )}
          {...form.register("message")}
        />
        <div
          ref={turnstileRef}
          data-shown={isChallengeShown || undefined}
          className="col-span-full leading-0 not-data-shown:absolute not-data-shown:size-0 not-data-shown:overflow-hidden"
        />
        <Button
          type="submit"
          disabled={isSubmitting}
          aria-live="polite"
          className="col-span-full h-10 gap-1 bg-foreground text-base text-background hover:bg-foreground/80"
        >
          {isSubmitting ? (
            <IconLoader aria-hidden="true" className="animate-spin" />
          ) : (
            <IconSend aria-hidden="true" />
          )}
          {isSubmitting ? "Sending..." : "Send"}
        </Button>
        <p role="status" className="sr-only">
          {response?.text}
        </p>
      </form>
      <div
        aria-hidden="true"
        data-shown={response ? true : undefined}
        className="group grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-smooth data-shown:grid-rows-[1fr] motion-reduce:transition-none"
      >
        <p
          className={cn(
            "min-h-0 opacity-0 transition-opacity duration-300 ease-smooth group-data-shown:opacity-100 motion-reduce:transition-none",
            displayedResponse?.isError ? "text-destructive" : "text-success",
          )}
        >
          <span className="block pt-4">{displayedResponse?.text}</span>
        </p>
      </div>
      {children}
      <div
        aria-hidden="true"
        data-shown={response ? true : undefined}
        className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-smooth data-shown:grid-rows-[0fr] max-lg:hidden motion-reduce:transition-none"
      >
        <div className="min-h-0 overflow-hidden">
          <div className="h-10" />
        </div>
      </div>
    </>
  );
}
