import type { ReactNode } from "react";

type FooterLinkProps = {
  href: string;
  icon: ReactNode;
  label: string;
  opensInNewTab?: boolean;
};

export function FooterLink({
  href,
  icon,
  label,
  opensInNewTab,
}: FooterLinkProps) {
  return (
    <a
      href={href}
      target={opensInNewTab ? "_blank" : undefined}
      rel={opensInNewTab ? "noopener" : undefined}
      className="group link-underline inline-flex items-center gap-2"
    >
      <span className="text-muted-foreground transition-colors duration-250 ease-smooth group-hover:text-foreground group-focus-visible:text-foreground [&_svg]:size-5">
        {icon}
      </span>
      {label}
    </a>
  );
}
