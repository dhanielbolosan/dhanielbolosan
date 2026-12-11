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
      className="group relative inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card p-3 after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:scale-x-0 after:rounded-full after:bg-foreground after:opacity-0 after:transition-[scale,opacity] after:duration-250 after:ease-smooth hover:after:scale-x-100 hover:after:opacity-100 focus-visible:after:scale-x-100 focus-visible:after:opacity-100 max-md:after:hidden md:rounded-none md:border-0 md:bg-transparent md:p-0"
    >
      <span className="text-muted-foreground transition-colors duration-250 ease-smooth group-hover:text-foreground group-focus-visible:text-foreground [&_svg]:size-5">
        {icon}
      </span>
      {label}
    </a>
  );
}
