import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconFileText,
  IconMail,
} from "@tabler/icons-react";

const profileLinks = [
  { label: "Email", href: "mailto:dhanielb808@gmail.com", Icon: IconMail },
  {
    label: "Résumé",
    href: "/Dhaniel_Bolosan_Resume.pdf",
    Icon: IconFileText,
    opensInNewTab: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/dhanielbolosan",
    Icon: IconBrandGithub,
    opensInNewTab: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/dhaniel-bolosan/",
    Icon: IconBrandLinkedin,
    opensInNewTab: true,
  },
];

export function ProfileLinks() {
  return (
    <nav
      aria-label="Links"
      className="mt-4 flex justify-between gap-2 text-sm sm:flex-wrap sm:justify-start sm:gap-x-4 sm:gap-y-2"
    >
      {profileLinks.map(({ label, href, Icon, opensInNewTab }) => (
        <a
          key={label}
          href={href}
          target={opensInNewTab ? "_blank" : undefined}
          rel={opensInNewTab ? "noopener" : undefined}
          className="group -my-3 py-3 text-muted-foreground transition-colors hover:text-foreground motion-reduce:transition-none lg:my-0 lg:py-0"
        >
          <span className="inline-flex items-center gap-1 border-b border-transparent group-hover:border-current">
            <Icon aria-hidden="true" className="size-4" />
            {label}
          </span>
        </a>
      ))}
    </nav>
  );
}
