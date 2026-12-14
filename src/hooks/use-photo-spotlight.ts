import { useEffect, type RefObject } from "react";

export function usePhotoSpotlight(photoRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const photo = photoRef.current;
    if (!photo) return;

    const html = document.documentElement;

    const paintSpotlight = () => {
      const photoBox = photo.getBoundingClientRect();
      html.style.setProperty(
        "--spotlight-x",
        `${photoBox.left + photoBox.width / 2}px`,
      );
      html.style.setProperty(
        "--spotlight-y",
        `${photoBox.top + photoBox.height / 2}px`,
      );
    };

    paintSpotlight();
    window.addEventListener("resize", paintSpotlight);
    window.addEventListener("scroll", paintSpotlight, {
      passive: true,
      capture: true,
    });

    return () => {
      window.removeEventListener("resize", paintSpotlight);
      window.removeEventListener("scroll", paintSpotlight, { capture: true });
      html.style.removeProperty("--spotlight-x");
      html.style.removeProperty("--spotlight-y");
    };
  }, [photoRef]);
}
