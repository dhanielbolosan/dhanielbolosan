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
    <footer className="mt-4 flex flex-col-reverse gap-4 md:mt-2 md:flex-row md:items-center md:justify-between">
      <span className="inline-flex items-center gap-2">
        <span className="inline-flex items-center gap-1">
          <IconMapPin className="size-5 text-muted-foreground" />
          {profile.location}
        </span>
        <HawaiiClock />
      </span>
      <nav
        aria-label="Links"
        className="flex justify-between md:justify-start md:gap-6"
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
