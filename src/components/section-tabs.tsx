import { useState, type ReactNode, type TouchEvent } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";
import { ProjectsPanel } from "@/components/projects/projects-panel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PROFILE_TAB = "Profile";
const PROJECTS_TAB = "Projects";
const EMPTY_TABS = ["Experience", "Education", "Skills"];
const ALL_TABS = [
  PROFILE_TAB,
  "Experience",
  "Education",
  PROJECTS_TAB,
  "Skills",
];
const STACKED_QUERY = "(width < 64rem)";
const SWIPE_DISTANCE_PX = 48;
const HORIZONTAL_SWIPE_RATIO = 1.5;

const panelClassName =
  "col-start-1 row-start-2 transition-[opacity,visibility] duration-300 ease-smooth data-hidden:invisible data-hidden:opacity-0 motion-reduce:transition-none";

type SwipeStart = { x: number; y: number } | null;

export function SectionTabs({ profile }: { profile: ReactNode }) {
  const isStacked = useMediaQuery(STACKED_QUERY);
  const [chosenTab, setChosenTab] = useState(PROFILE_TAB);
  const [swipeStart, setSwipeStart] = useState<SwipeStart>(null);
  const shownTab =
    !isStacked && chosenTab === PROFILE_TAB ? PROJECTS_TAB : chosenTab;

  const handleTouchStart = (event: TouchEvent) => {
    const isTyping = (event.target as HTMLElement).closest("input, textarea");
    const touch = event.touches[0];
    setSwipeStart(
      isStacked && !isTyping ? { x: touch.clientX, y: touch.clientY } : null,
    );
  };

  const handleTouchEnd = (event: TouchEvent) => {
    if (!swipeStart) return;

    const touch = event.changedTouches[0];
    const horizontalDistance = touch.clientX - swipeStart.x;
    const verticalDistance = touch.clientY - swipeStart.y;
    setSwipeStart(null);

    const isHorizontalSwipe =
      Math.abs(horizontalDistance) > SWIPE_DISTANCE_PX &&
      Math.abs(horizontalDistance) >
        Math.abs(verticalDistance) * HORIZONTAL_SWIPE_RATIO;
    if (!isHorizontalSwipe) return;

    const nextIndex =
      ALL_TABS.indexOf(shownTab) + (horizontalDistance < 0 ? 1 : -1);
    if (ALL_TABS[nextIndex]) setChosenTab(ALL_TABS[nextIndex]);
  };

  return (
    <Tabs
      value={shownTab}
      onValueChange={setChosenTab}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="mx-auto grid min-h-dvh w-full max-w-xl grid-cols-1 grid-rows-[auto_1fr] gap-4 p-4 sm:px-6 lg:min-h-0 lg:max-w-312 lg:grid-cols-2 lg:gap-x-12 lg:py-0"
    >
      <TabsList className="col-start-1 row-start-1 items-baseline justify-center gap-4 lg:col-start-2 lg:justify-start lg:gap-6 lg:self-end">
        {ALL_TABS.map((tabName) => (
          <TabsTrigger
            key={tabName}
            value={tabName}
            className={cn(
              "font-heading text-sm leading-8 font-semibold tracking-[-0.02em] text-muted-foreground/60 transition-[font-size,color] duration-300 ease-smooth hover:text-muted-foreground data-active:text-lg data-active:text-foreground motion-reduce:transition-none lg:text-lg lg:data-active:text-2xl",
              tabName === PROFILE_TAB && "lg:hidden",
            )}
          >
            <span aria-hidden className="text-lg lg:text-2xl">
              {"\u200b"}
            </span>
            {tabName}
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContent
        value={PROFILE_TAB}
        keepMounted
        render={(panelProps) => (
          <div
            {...panelProps}
            hidden={false}
            inert={isStacked && panelProps.inert}
          />
        )}
        className={cn(
          panelClassName,
          "lg:row-span-2 lg:row-start-1 lg:data-hidden:visible lg:data-hidden:opacity-100",
        )}
      >
        {profile}
      </TabsContent>
      <TabsContent
        value={PROJECTS_TAB}
        keepMounted
        render={(panelProps) => <div {...panelProps} hidden={false} />}
        className={cn(panelClassName, "lg:col-start-2")}
      >
        <ProjectsPanel />
      </TabsContent>
      {EMPTY_TABS.map((tabName) => (
        <TabsContent
          key={tabName}
          value={tabName}
          keepMounted
          render={(panelProps) => <div {...panelProps} hidden={false} />}
          className={cn(panelClassName, "lg:col-start-2")}
        />
      ))}
    </Tabs>
  );
}
