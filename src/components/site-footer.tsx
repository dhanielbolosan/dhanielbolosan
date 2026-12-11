import { contactLinks, profile } from "@/lib/site";
import { FooterLink } from "@/components/footer-link";
import { HawaiiClock } from "@/components/hawaii-clock";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconFileText,
  IconMail,
  IconMapPin,
} from "@tabler/icons-react";

export function SiteFooter() {
  return (
    <footer className="mt-10 flex flex-col gap-4 border-t border-border pt-6 md:mt-2 md:flex-row md:items-center md:justify-between md:border-0 md:pt-0">
      <span className="inline-flex items-center gap-2">
        <IconMapPin className="size-5 text-muted-foreground" />
        {profile.location}
        <HawaiiClock />
      </span>
      <nav
        aria-label="Links"
        className="grid grid-cols-2 gap-2 md:flex md:gap-6"
      >
        <FooterLink
          href={contactLinks.email}
          icon={<IconMail />}
          label="Email"
        />
        <FooterLink
          href={contactLinks.resume}
          icon={<IconFileText />}
          label="Resume"
          opensInNewTab
        />
        <FooterLink
          href={contactLinks.github}
          icon={<IconBrandGithub />}
          label="GitHub"
          opensInNewTab
        />
        <FooterLink
          href={contactLinks.linkedin}
          icon={<IconBrandLinkedin />}
          label="LinkedIn"
          opensInNewTab
        />
      </nav>
    </footer>
  );
}
