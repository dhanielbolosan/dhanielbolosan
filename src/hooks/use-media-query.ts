import { useSyncExternalStore } from "react";

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (handleChange) => {
      const mediaQueryList = matchMedia(query);
      mediaQueryList.addEventListener("change", handleChange);

      return () => mediaQueryList.removeEventListener("change", handleChange);
    },
    () => matchMedia(query).matches,
  );
}
