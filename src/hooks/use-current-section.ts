import { useEffect, useState } from "react";

const BOTTOM_TOLERANCE_PX = 2;
const MANUAL_SCROLL_EVENTS = ["wheel", "touchmove", "keydown"];

export function useCurrentSection(sectionIds: string[]) {
  const [scrolledSectionId, setScrolledSectionId] = useState<string | null>(
    null,
  );
  const [chosenSectionId, setChosenSectionId] = useState<string | null>(null);

  useEffect(() => {
    const findScrolledSection = () => {
      const isAtBottom =
        innerHeight + scrollY >=
        document.documentElement.scrollHeight - BOTTOM_TOLERANCE_PX;
      const reachedSectionIds = sectionIds.filter((sectionId) => {
        const sectionTop = document
          .getElementById(sectionId)
          ?.getBoundingClientRect().top;

        return sectionTop !== undefined && sectionTop <= innerHeight / 2;
      });

      setScrolledSectionId(
        (isAtBottom ? sectionIds.at(-1) : reachedSectionIds.at(-1)) ?? null,
      );
    };

    const handleManualScroll = () => setChosenSectionId(null);

    findScrolledSection();
    addEventListener("scroll", findScrolledSection, { passive: true });
    for (const eventName of MANUAL_SCROLL_EVENTS)
      addEventListener(eventName, handleManualScroll, { passive: true });

    return () => {
      removeEventListener("scroll", findScrolledSection);
      for (const eventName of MANUAL_SCROLL_EVENTS)
        removeEventListener(eventName, handleManualScroll);
    };
  }, [sectionIds]);

  return {
    currentSectionId: chosenSectionId ?? scrolledSectionId,
    chooseSection: setChosenSectionId,
  };
}
