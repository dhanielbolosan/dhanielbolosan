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
      className="mt-4 flex justify-between gap-2 lg:justify-start lg:gap-6"
    >
      {profileLinks.map(({ label, href, Icon, opensInNewTab }) => (
        <a
          key={label}
          href={href}
          target={opensInNewTab ? "_blank" : undefined}
          rel={opensInNewTab ? "noopener" : undefined}
          className="group link-underline inline-flex items-center gap-1"
        >
          <Icon
            aria-hidden="true"
            className="size-5 text-muted-foreground transition-colors duration-300 ease-smooth group-hover:text-foreground group-focus-visible:text-foreground"
          />
          {label}
        </a>
      ))}
    </nav>
  );
}
