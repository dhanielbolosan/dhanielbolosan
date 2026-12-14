import type { Ref } from "react";
import { ContactForm } from "@/components/contact/contact-form";
import { ProfileLinks } from "@/components/profile-links";
import { ProfilePhoto } from "@/components/profile-photo";

export function Profile({ photoRef }: { photoRef: Ref<HTMLDivElement> }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4 lg:gap-6">
        <ProfilePhoto ref={photoRef} />
        <h1 className="flex-1 font-heading text-4xl leading-10 font-semibold tracking-[-0.035em] lg:text-5xl lg:leading-none">
          Dhaniel Bolosan
        </h1>
      </div>
      <p className="text-lg leading-7 text-balance text-muted-foreground">
        Aloha! I'm a full-stack software engineer based in Hawaiʻi with a
        passion for building impactful applications and tools utilizing modern
        technologies across AI, Cloud, and Web3.
      </p>
      <section aria-labelledby="contact-heading">
        <h2
          id="contact-heading"
          className="mb-4 font-heading text-xl leading-7 font-semibold"
        >
          Want to chat?
        </h2>
        <ContactForm>
          <ProfileLinks />
        </ContactForm>
      </section>
    </div>
  );
}
