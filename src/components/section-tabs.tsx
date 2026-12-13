import { useState } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { sectionTabs } from "@/lib/site";
import { ContactForm } from "@/components/contact/contact-form";
import { ProjectsPanel } from "@/components/projects/projects-panel";
import {
  Tabs,
  TabsContent,
  TabsIndicator,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

const CONTACT_TAB = "Contact";
const MOBILE_QUERY = "(max-width: 767px)";

export function SectionTabs() {
  const isPhone = useMediaQuery(MOBILE_QUERY);
  const [chosenTab, setChosenTab] = useState<string>(sectionTabs[0]);
  const shownTab =
    isPhone && chosenTab === CONTACT_TAB ? sectionTabs[0] : chosenTab;

  return (
    <>
      <Tabs value={shownTab} onValueChange={setChosenTab} className="mt-4">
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
            keepMounted={tabName === CONTACT_TAB}
            className={
              tabName === CONTACT_TAB
                ? "max-md:hidden md:h-84 md:pt-2"
                : "md:h-84"
            }
          >
            {tabName === "Projects" && <ProjectsPanel />}
            {tabName === CONTACT_TAB && !isPhone && <ContactForm />}
          </TabsContent>
        ))}
      </Tabs>
      <section
        aria-labelledby="mobile-contact-heading"
        className="mt-8 md:hidden"
      >
        <h2
          id="mobile-contact-heading"
          className="mb-4 font-heading text-xl font-semibold"
        >
          Want to chat?
        </h2>
        {isPhone && <ContactForm />}
      </section>
    </>
  );
}
