import { sectionTabs } from "@/lib/site";
import {
  Tabs,
  TabsContent,
  TabsIndicator,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export function SectionTabs() {
  return (
    <Tabs defaultValue={sectionTabs[0]} className="mt-8 md:mt-4">
      <TabsList className="sticky top-0 z-10 -mx-5 gap-2 overflow-x-auto px-5 py-2 backdrop-blur-md [scrollbar-width:none] md:relative md:mx-0 md:gap-6 md:overflow-visible md:border-b-[1.5px] md:border-foreground/20 md:p-0 md:backdrop-blur-none">
        {sectionTabs.map((tabName) => (
          <TabsTrigger
            key={tabName}
            value={tabName}
            className="rounded-full px-4 py-2 data-active:bg-foreground data-active:text-background md:rounded-none md:p-0 md:data-active:bg-transparent md:data-active:text-foreground"
          >
            {tabName}
          </TabsTrigger>
        ))}
        <TabsIndicator className="hidden md:block" />
      </TabsList>
      {sectionTabs.map((tabName) => (
        <TabsContent key={tabName} value={tabName} className="md:h-84" />
      ))}
    </Tabs>
  );
}
