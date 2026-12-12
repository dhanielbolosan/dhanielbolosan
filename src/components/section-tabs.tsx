import { sectionTabs } from "@/lib/site";
import { ProjectsPanel } from "@/components/projects/projects-panel";
import {
  Tabs,
  TabsContent,
  TabsIndicator,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

const CONTACT_TAB = "Contact";

export function SectionTabs() {
  return (
    <>
      <Tabs defaultValue={sectionTabs[0]} className="mt-8 md:mt-4">
        <TabsList className="gap-5 border-b md:gap-6">
          {sectionTabs.map((tabName) => (
            <TabsTrigger
              key={tabName}
              value={tabName}
              className={tabName === CONTACT_TAB ? "max-md:hidden" : undefined}
            >
              {tabName}
            </TabsTrigger>
          ))}
          <TabsIndicator />
        </TabsList>
        {sectionTabs.map((tabName) => (
          <TabsContent
            key={tabName}
            value={tabName}
            className={
              tabName === CONTACT_TAB ? "max-md:hidden md:h-84" : "md:h-84"
            }
          >
            {tabName === "Projects" && <ProjectsPanel />}
          </TabsContent>
        ))}
      </Tabs>
      <section
        aria-labelledby="mobile-contact-heading"
        className="mt-8 md:hidden"
      >
        <h2
          id="mobile-contact-heading"
          className="font-heading text-xl font-semibold"
        >
          Want to chat?
        </h2>
      </section>
    </>
  );
}
