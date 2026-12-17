import { useCurrentSection } from "@/hooks/use-current-section";

const sections = [
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const sectionIds = sections.map((section) => section.id);

export function SiteNav() {
  const { currentSectionId, chooseSection } = useCurrentSection(sectionIds);

  return (
    <aside className="sticky top-0 z-30 -mx-4 flex flex-wrap items-center justify-between gap-3 bg-background p-4 sm:-mx-6 sm:flex-nowrap sm:gap-6 sm:px-6 lg:top-32 lg:mx-0 lg:w-48 lg:shrink-0 lg:flex-col lg:items-start lg:gap-3 lg:self-start lg:bg-transparent lg:p-0">
      <a
        href="#hero"
        aria-label="Dhaniel Bolosan, back to top"
        className="font-heading font-semibold tracking-tight"
      >
        <span className="sm:hidden">DB</span>
        <span className="max-sm:hidden">Dhaniel Bolosan</span>
      </a>
      <nav
        aria-label="Sections"
        className="order-last w-full sm:order-none sm:w-auto sm:flex-1"
      >
        <ul className="flex justify-between gap-3 text-sm sm:justify-start sm:gap-6 lg:flex-col lg:gap-2">
          {sections.map((section) => {
            const isCurrent = section.id === currentSectionId;

            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={isCurrent ? "location" : undefined}
                  data-current={isCurrent || undefined}
                  onClick={() => chooseSection(section.id)}
                  className="-my-3 block py-3 text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline data-current:text-foreground data-current:underline motion-reduce:transition-none lg:my-0 lg:py-0"
                >
                  {section.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
