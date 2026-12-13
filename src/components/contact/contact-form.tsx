import { useState } from "react";
import { useContactForm } from "@/hooks/use-contact-form";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const fieldClassName =
  "w-full min-w-0 rounded-lg border border-foreground/12 bg-foreground/5 px-3 transition-colors outline-none placeholder:text-muted-foreground/60 focus:border-foreground/40 focus:bg-foreground/8 aria-invalid:border-destructive";

const labelClassName = "text-muted-foreground max-md:not-first:mt-2 md:pt-2";

const statusToneClassNames: Record<string, string> = {
  error: "text-destructive",
  sent: "text-success",
  sending: "text-muted-foreground",
  idle: "text-muted-foreground",
};

export function ContactForm() {
  const {
    form,
    handleSubmit,
    isSubmitting,
    statusMessage,
    statusTone,
    isChallengeShown,
    turnstileRef,
  } = useContactForm();
  const { errors } = form.formState;
  const [shownStatus, setShownStatus] = useState({
    message: statusMessage,
    tone: statusTone,
  });

  if (statusMessage && statusMessage !== shownStatus.message)
    setShownStatus({ message: statusMessage, tone: statusTone });

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="grid gap-x-4 gap-y-1 md:h-full md:w-1/2 md:grid-cols-[auto_minmax(0,1fr)] md:grid-rows-[auto_auto_1fr] md:gap-y-2"
    >
      <label htmlFor="contact-name" className={labelClassName}>
        Name
      </label>
      <input
        id="contact-name"
        autoComplete="name"
        placeholder="Your Name"
        aria-invalid={Boolean(errors.name)}
        className={cn("h-10", fieldClassName)}
        {...form.register("name")}
      />
      <label htmlFor="contact-email" className={labelClassName}>
        Email
      </label>
      <input
        id="contact-email"
        type="email"
        autoComplete="email"
        spellCheck={false}
        placeholder="example@gmail.com"
        aria-invalid={Boolean(errors.email)}
        className={cn("h-10", fieldClassName)}
        {...form.register("email")}
      />
      <label htmlFor="contact-message" className={labelClassName}>
        Message
      </label>
      <textarea
        id="contact-message"
        placeholder="Enter your message here"
        aria-invalid={Boolean(errors.message)}
        className={cn(
          "h-32 resize-none py-2 md:h-full md:min-h-24",
          fieldClassName,
        )}
        {...form.register("message")}
      />
      <div
        ref={turnstileRef}
        data-shown={isChallengeShown || undefined}
        className="max-md:mt-2 md:col-start-2 not-data-shown:absolute not-data-shown:size-0 not-data-shown:overflow-hidden [&_iframe]:block"
      />
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 md:col-start-2 md:mt-0 md:flex-nowrap">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-10 px-4 text-base"
        >
          Send message
        </Button>
        <p
          key={shownStatus.message}
          aria-hidden="true"
          data-hidden={!statusMessage || undefined}
          className={cn(
            "basis-full transition-opacity empty:hidden duration-250 ease-smooth animate-in fade-in data-hidden:opacity-0 md:basis-auto md:whitespace-nowrap",
            statusToneClassNames[shownStatus.tone],
          )}
        >
          {shownStatus.message}
        </p>
        <p role="status" className="sr-only">
          {statusMessage}
        </p>
      </div>
    </form>
  );
}
