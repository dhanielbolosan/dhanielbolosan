import type { ReactNode } from "react";

type PageSectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

export function PageSection({ id, title, children }: PageSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-28 sm:scroll-mt-20 lg:scroll-mt-16"
    >
      <h2 id={`${id}-heading`} className="mb-4 text-lg font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}
